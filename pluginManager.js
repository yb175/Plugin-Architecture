export class PluginManager {
    plugins = []
    register(plugin) {
        if (!plugin.name) {
            console.error(" Plugin must have a name")
        }
        this.plugins.push(plugin)

        // why ??? 
        return this 
    }

    unRegister(plugin){
        this.plugins = this.plugins.filter(p => p.name !== plugin.name)
    }

    getPlugins(){
        
        return this.plugins
    }

    excecute(context){
        // if(!context.content){
        //     console.error("context is empty")
        //     return false
        // }
        
        this.plugins.forEach((plugin)=>{
            context.content = plugin.execute(context.content) 
        })
        return context 
    }
}