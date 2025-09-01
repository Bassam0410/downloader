import express from "express"
import bodyParser from "body-parser"
import fs from "fs"
import youtubedlexec from "youtube-dl-exec"
import { dirname } from "path"
import { fileURLToPath } from "url"
import ffmpegPath from "ffmpeg-static"
console.log("FFmpeg path:", ffmpegPath)


const download = youtubedlexec
const app = express()
const port = 3000;
const _filePath = fileURLToPath(import.meta.url)
const _dirname = dirname(_filePath)
app.use(bodyParser.urlencoded({ extended: true }))

const path = `${_dirname}/public/audio.mp3`
app.use(express.static('public'))

app.get("/", (req, res) => {
    res.render('index.ejs'
    )
})

app.post("/download", (req, res) => {
    const url = req.body.url;

    if (!check(url)) return res.render("index.ejs");
    try {
        download(url, {
            output: path,
            format: 'bestaudio',
        })
            .then(() => {

                console.log('Download and  completed');
                res.render('index.ejs', { videos: true });
            }).catch((error) => {
                console.log(error);

                res.render('error.ejs')
            })
    } catch (error) {
        // console.log(error);
        res.render('error.ejs');
        console.error("Download error:", error.stderr || error.message);
    }
});

app.get('/update', (req, res) => {
    res.render('update.ejs')
})

app.listen(port, () => {
    console.log(`Running on http://localhost:3000`);

})


function check(url) {
    try {
        new URL(url)
        return true
    } catch (error) {
    }
}