const express = require("express");
const {
    getpostsList,
    addNewPost,
    sendPostById,
    patchPostById,
    putpostsById,
    removePostById,
} = require("../controllers/postsController")
const router = express.Router();

router.get("/", getpostsList);

router.post("/",addNewPost);

router.post("/:id",sendPostById);

router.patch("/:id",patchPostById);

router.put("/:id",putpostsById);

router.delete("/:id",removePostById);

module.exports = router;