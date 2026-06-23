import { PluginManager } from "./pluginManager.js";
export class BlogEngine {
    constructor() {
        this.PluginManager = new PluginManager()
    }
    use(plugin) {
        this.PluginManager.register(plugin)
        return this;
    }
    process(content) {
        let result = content ; 
        this.PluginManager.getPlugins().forEach((plugin)=>{
            console.log(plugin)
            result = plugin.execute(result)
        }) 
        return result ; 
    }   
}
