
module.exports = function(req,res,next){
    const key = req.headers['x-api-key'];
    if(!key) return res.status(401).json({error:'Missing API key'});
    if(key === process.env.USER_KEY) { req.user={id:'user1', role:'user'}; return next(); }
    if(key === process.env.ADMIN_KEY) { req.user={id:'admin', role:'admin'}; return next(); }
    return res.status(403).json({error:'Invalid API key'});
};
