const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "Users", required: true },
    caption: { tpye: String, default: "" },
    mediaUrl: { type: String },
    mediaType: { type: String, enum: ['image', 'video'] },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Users" }],
    comments: [{
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "Users", required: true },
        text: { type: String, required: true },
        createdAt: { type: Date, default: Date.now }
    }]
},
    { timestamps: true, versionkey: false }
)

module.exports = mongoose.model("Posts", postSchema)