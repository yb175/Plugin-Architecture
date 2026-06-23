import { BlogEngine } from "./blogEngine.js";
import upperCasePlugin from "./plugins/upperCase.js";
import emojiPlugin from "./plugins/emojiPlugin.js";
const blogEngine = new BlogEngine() ; 

blogEngine
    .use(emojiPlugin) 
    .use(upperCasePlugin)

const result = blogEngine.process(
    'This is my first blog' 
)

console.log(result) ; 