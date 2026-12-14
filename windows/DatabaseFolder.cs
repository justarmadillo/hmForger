using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Text;
using System.Web.Script.Serialization;

class DatabaseFolder
{
    const string ExtensionId = "almiakmbepejhcjnfhhjkcfabeepefno";

    static object Open(Dictionary<string, string> request)
    {
        string root;
        switch (request["browser"])
        {
            case "brave": root = @"BraveSoftware\Brave-Browser"; break;
            case "edge": root = @"Microsoft\Edge"; break;
            case "chrome": root = @"Google\Chrome"; break;
            default: return new { error = "Unsupported browser." };
        }
        var data = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), root, "User Data");
        string profile;
        request.TryGetValue("profile", out profile);
        // Only use paths discovered locally. Messages cannot supply a filesystem path.
        var matches = new Dictionary<string, string>();
        if (Directory.Exists(data))
        {
            foreach (var dir in Directory.GetDirectories(data))
            {
                var folder = Path.Combine(dir, "Local Extension Settings", ExtensionId);
                if (Directory.Exists(folder)) matches[Path.GetFileName(dir)] = folder;
            }
        }
        if (matches.Count == 0) return new { error = "No Forger database found in the standard browser profile folders." };
        if (profile == null && matches.Count > 1) return new { profiles = matches.Keys.ToArray() };
        string path;
        if (!matches.TryGetValue(profile ?? matches.Keys.First(), out path))
            return new { error = "Unknown browser profile." };
        Process.Start(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows), "explorer.exe"), "\"" + path + "\"");
        return new { opened = true };
    }

    static void Main(string[] args)
    {
        if (args.Length == 0 || args[0] != "chrome-extension://" + ExtensionId + "/") return;
        var json = new JavaScriptSerializer();
        var input = new BinaryReader(Console.OpenStandardInput());
        object reply;
        try
        {
            int size = input.ReadInt32();
            if (size < 1 || size > 4096) return;
            var request = Encoding.UTF8.GetString(input.ReadBytes(size));
            reply = Open(json.Deserialize<Dictionary<string, string>>(request));
        }
        catch (Exception)
        {
            reply = new { error = "Could not open the Forger database folder in Explorer." };
        }
        var bytes = Encoding.UTF8.GetBytes(json.Serialize(reply));
        using (var output = new BinaryWriter(Console.OpenStandardOutput()))
        {
            output.Write(bytes.Length);
            output.Write(bytes);
        }
    }
}
