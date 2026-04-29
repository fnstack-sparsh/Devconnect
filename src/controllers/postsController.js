


const getpostsList = (req, res) => {
    res.send("hello from server!");
};

const addNewPost = (req,res)=>{
    res.send("ja kar diya post")
};

const sendPostById =(req,res)=>{
    res.send("ye le yah wala poora blogs hai!")
};

const patchPostById = (req,res)=>{
    res.send("small change in post list!")
};

const putpostsById = (req,res)=>{
    res.send("big change in post list")
};

const removePostById = (req,res)=>{
    res.send("delete a data in post list!")
};


module.exports = {getpostsList,addNewPost,sendPostById,patchPostById,putpostsById,removePostById};