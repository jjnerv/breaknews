import News from "../models/News.js";
import {
    createService, 
    findAllService, 
    countNewsService, 
    topNewsService, 
    findByIdService, 
    searchByTitleService,
    byUserService,
    updateUserService,
    deleteUserService,
    likeNewsService,
    deleteLikeNewsService,
    addcommentsNewsService,
    deleteCommentsNewsService
} from "../services/news.service.js";

const create = async (req, res) => {
    try {
        const { title, text, banner } = req.body;

        if(!title || !banner || !text) {
            res.status(400).send({
                message: "Submit all fields for registration",
            });
        }

        await createService({
            title,
            text,
            banner,
            user: req.userId,
        });

        res.send(201)

        next();    
    } catch (err) {
        res.status(500).send({ message: err.message })
    }
}

const findAll = async (req, res) => {

    try {
        let { limit, offset } = req.query;
        limit = Number(limit);
        offset = Number(offset);
        const news = await findAllService(limit, offset);
        const total = await countNewsService();
        const currentUrl = req.baseUrl;
        const next = offset + limit;
        const nextUrl = next < total ? `${currentUrl}?limit=${limit}&offset={next}` : null;

        const previous = offset - limit < 0 ? null : offset - limit;
        const previousUrl = previous != null ? `${currentUrl}?limit=${limit}&offset={previous}` : null

        if(!limit) {
            limit = 2;
        }

        if(!offset) {
            offset = 0;
        }

        if(news.length === 0) {
            return res.status(400).send({
                message: "There are no registered news",
            });
        }
        res.send({
            nextUrl,
            previousUrl,
            limit,
            offset,
            total,
            results: news.map(item => ({
                id: item._id,
                title: item.title,
                text: item.text,
                banner: item.banner,
                likes: item.likes,
                comments: item.comments,
                name: item.user.name,
                username: item.user.username,
                avatar: item.user.avatar,
            }))
        });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }

};

const topNews = async (req, res) => {
    try {

        const news = await topNewsService();

        if(!news) {
            return res.status(400).send({ message: "There is no registered post" });
        }

        res.send({
            news: {
                id: news._id,
                title: news.title,
                text: news.text,
                banner: news.banner,
                likes: news.likes,
                comments: news.comments,
                name: news.user.name,
                username: news.user.username,
                avatar: news.user.avatar,
            }
        })
    } catch (err) {
        res.status(400).send({ message: err.message });
    }

}

const findById = async (req, res) => {
    try {
        const { id } = req.params;
        const news = await findByIdService(id);

        return res.send({
            news: {
                id: news._id,
                title: news.title,
                text: news.text,
                banner: news.banner,
                likes: news.likes,
                comments: news.comments,
                name: news.user.name,
                username: news.user.username,
                avatar: news.user.avatar,
            }            
        })
    } catch (err) {
        res.status(400).send({ message: err.message });
    }
}

const searchByTitle = async (req, res) => {
    try {
        const { title } = req.query;
        const news = await searchByTitleService(title);

        console.log("news ", news.length);

        if(news.length === 0) {
            return res.status(400)
                   .send({ message: "There are no posts with this title" });
        }

        return res.send({
            results: news.map((item) => ({
                id: item._id,
                title: item.title,
                text: item.text,
                banner: item.banner,
                likes: item.likes,
                comments: item.comments,
                name: item.user.name,
                username: item.user.username,
                avatar: item.user.avatar,
            })),
        });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
}

const byUser = async (req, res) => {
    try {
        const id = req.userId;
        const news = await byUserService(id);

        return res.send({
            results: news.map((item) => ({
                id: item._id,
                title: item.title,
                text: item.text,
                banner: item.banner,
                likes: item.likes,
                comments: item.comments,
                name: item.user.name,
                username: item.user.username,
                avatar: item.user.avatar,
            })),
        });        
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
}

const updateUser = async (req, res) => {
    try {
        const { title, text, banner } = req.body;
        const { id } = req.params;

        if(!title && !banner && !text) {
            res.status(400).send({
                message: "Submit at least one field to upadate the post"
            });
        }

        const news = await findByIdService(id);

        if(String(news.user.id) !== req.userId){
            res.status(400).send({
                message: "You didn't update this post"
            });            
        }

        await updateUserService(id, title, text, banner);

        return res.send({ message: "Post successfully updated!" });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const news = await findByIdService(id);

        if(String(news.user.id) !== req.userId){
            res.status(400).send({
                message: "You didn't delete this News"
            });            
        }

        await deleteUserService(id);

        return res.send({ message: "News successfully deleted!" });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
}

const likeNews = async (req, res) => {
    try {

        const { id } = req.params;
        const userId = req.userId;

        const newsLiked = await likeNewsService(id, userId);

        if(!newsLiked) {
            await deleteLikeNewsService(id, userId);
            return res.status(200).send({ message: "Like successfully removed" });
        }

        res.send({ message: "Like done successfully" });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
}

const commentsNews = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;
        const comment = req.body;

        if(!comment) {
            return res.status(400).send({ message: "Write a message to comment" });
        }

        await addcommentsNewsService(id, userId, comment);
        res.send({ message: "Comment done successfully" });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
}

const deleteCommentsNews = async (req, res) => {
    try {
        const { idNews, idComment } = req.params;
        const userId = req.userId;

        await deleteCommentsNewsService(idNews, userId, idComment);

        const commentFinder = commentDeleted.comments.find(comment => comment.idComment === idComment); 

        if(!commentFinder) {
            return res.status(404).send({ message: "Comment not found" });
        }

        if(commentFinder.userId !== userId) {
            return res.status(400).send({ message: "You cant delete this comment" });
        }

        res.send({ message: "Comment successfully removed" });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

export {
    byUser,
    create,
    findAll,
    topNews,
    likeNews,
    findById,
    updateUser,
    deleteUser,
    commentsNews,
    searchByTitle,
    deleteCommentsNews
}