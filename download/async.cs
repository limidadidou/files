using System;
using System.IO;
public class Async
{
    static void Main(string[] args)
    {
        string appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
        string ficheiro = Path.Combine(Path.Combine(appData, "LOVE", "lovefloresta"), "mods.lua");
        if (args[0] == "/add")
        {
            File.WriteAllText(ficheiro, @"local Mod = {}
local jogov=nil
function Mod.init(jogo)
    jogov=jogo
end
function Mod.keypressed(key)
    if key==""l"" then
        print(""----XDebug debug----"")
        print(""Player speed:"", jogov.player.speed)
        print(""Player angle:"", jogov.player.r)
        print(""Player x:"", jogov.player.x)
        print(""Player y:"", jogov.player.y)
        print(""Player angle:"", jogov.player.angle)
        print(""Player radius:"", jogov.player.r)
        print(""--------------------"")
    end
    if key==""k"" then
        for k, v in pairs(jogov.player) do
            print(k, ""="", v)
        end
    end
end
return Mod");
        }
        if (args[0] == "/delete")
        {
            File.Delete(ficheiro);
        }
    }
}