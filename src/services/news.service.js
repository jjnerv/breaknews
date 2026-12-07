import News from "../models/News.js";

const createService = (body) => News.create(body); 

const findAllService = (limit, offset) => News.find().sort({_id: -1}).skip(offset).limit(limit).populate("user");

const countNewsService = () => News.countDocuments();

const topNewsService = () => News.findOne().sort({ _id: -1 }).populate("user");

const findByIdService = (id) => News.findById(id).populate("user");

const searchByTitleService = (title) => News.find({
    title: {$regex: `${title || ""}`, $options: "i"}
})
.sort({ _id: -1 })
.populate("user");

const byUserService = (id) => News.find({ user: id })
.sort({ _id: -1 })
.populate("user");

const updateUserService = (id, title, text, banner) => News.findOneAndUpdate({_id: id}, {title, text, banner}, { rawResult: true });

const deleteUserService = (id) => News.findOneAndDelete({_id: id}, { rawResult: true });

const likeNewsService = (idNews, userId) => News.findOneAndUpdate(
    { _id: idNews, "likes.userId": 
        { $nin: [userId]}
    },
    { $push: { likes: { userId, created: new Date() } } }
);

const deleteLikeNewsService = (idNews, userId) => News.findOneAndDelete(
    { _id: idNews},
    { $pull: { likes: { userId } } }
);

const addcommentsNewsService = (idNews, userId, comment) => {
    const idComment = new Date().getTime().toString(36) + Math.random().toString(36).substring(2);

    return News.findOneAndUpdate({ _id: idNews}, {$push: { comments: { idComment, userId, comment, created: new Date() } } });
}

const deleteCommentsNewsService = (idNews, userId, idComment) => News.findOneAndUpdate(
    { _id: idNews},
    { $pull: { comments: { idComment, userId } } }
);

export {
    createService, 
    byUserService,
    findAllService,
    countNewsService,
    topNewsService,
    findByIdService,
    updateUserService,
    deleteUserService,
    likeNewsService,
    searchByTitleService,
    deleteLikeNewsService,
    addcommentsNewsService,
    deleteCommentsNewsService
}