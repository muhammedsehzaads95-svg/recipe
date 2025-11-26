
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const auth = require('../middlewares/auth');

const file = path.join(__dirname,'../data/recipes.json');

function load(){
    if(!fs.existsSync(file)) return [];
    try { return JSON.parse(fs.readFileSync(file)); }
    catch { return []; }
}
function save(data){
    fs.writeFileSync(file, JSON.stringify(data,null,2));
}

router.post('/', auth, (req,res)=>{
    const {title, ingredients, instructions, cookTime, tags, difficulty} = req.body;
    if(!title || !ingredients || !instructions)
        return res.status(400).json({error:'Missing fields'});
    let data = load();
    if(data.find(r=>r.title===title && r.userId===req.user.id))
        return res.status(400).json({error:'Duplicate recipe'});
    const recipe = {
        id: Date.now().toString(),
        title,
        ingredients,
        instructions,
        cookTime,
        tags: tags||[],
        difficulty: difficulty||"medium",
        userId: req.user.id
    };
    data.push(recipe);
    save(data);
    res.json(recipe);
});

router.get('/', (req,res)=>{
    res.json(load());
});

router.put('/:id', auth, (req,res)=>{
    let data = load();
    const idx = data.findIndex(r=>r.id===req.params.id);
    if(idx===-1) return res.status(404).json({error:'Not found'});
    if(data[idx].userId!==req.user.id)
        return res.status(403).json({error:'Not your recipe'});
    const {ingredients, instructions, cookTime, tags, difficulty} = req.body;
    if(ingredients) data[idx].ingredients=ingredients;
    if(instructions) data[idx].instructions=instructions;
    if(cookTime) data[idx].cookTime=cookTime;
    if(tags) data[idx].tags=tags;
    if(difficulty) data[idx].difficulty=difficulty;
    save(data);
    res.json(data[idx]);
});

router.delete('/:id', auth, (req,res)=>{
    let data = load();
    const idx = data.findIndex(r=>r.id===req.params.id);
    if(idx===-1) return res.status(404).json({error:'Not found'});
    if(data[idx].userId!==req.user.id && req.user.role!=='admin')
        return res.status(403).json({error:'Not allowed'});
    const removed = data.splice(idx,1);
    save(data);
    res.json({message:'Deleted', removed});
});

module.exports = router;
