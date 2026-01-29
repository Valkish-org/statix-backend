const express = require('express');
const cors = require('cors');
const YTDlpWrap = require('yt-dlp-wrap').default;
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

const TEMP_DIR = path.join(__dirname, 'temp');
const YT_DLP_PATH = process.env.YT_DLP_PATH || '/opt/render/project/src/.venv/bin/yt-dlp';

if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR, { recursive: true });
}

app.use(cors());
app.use(express.json());

let ytDlp;
try {
    ytDlp = new YTDlpWrap(YT_DLP_PATH);
} catch (error) {
    console.error('Erreur yt-dlp:', error.message);
}

app.post('/api/convert', async (req, res) => {
    try {
        const { url, format, quality } = req.body;

        if (!url || !format || !quality) {
            return res.status(400).json({ error: 'Parametres manquants' });
        }

        console.log('Conversion:', format, quality);

        const jobId = Date.now().toString();
        const outputFilename = 'video_' + jobId + '.' + format;
        const outputPath = path.join(TEMP_DIR, outputFilename);

        let ytDlpArgs = [url, '-o', outputPath];
        
        // FIX YOUTUBE 2025 - Utiliser le client Android
        ytDlpArgs.push('--extractor-args');
        ytDlpArgs.push('youtube:player_client=android');

        if (format === 'mp3') {
            ytDlpArgs.push('--extract-audio');
            ytDlpArgs.push('--audio-format');
            ytDlpArgs.push('mp3');
            ytDlpArgs.push('--audio-quality');
            ytDlpArgs.push(quality.replace('k', ''));
        } else if (format === 'mp4') {
            if (quality === '2160p') {
                ytDlpArgs.push('-f');
                ytDlpArgs.push('bestvideo[height<=2160]+bestaudio/best');
            } else if (quality === '1080p') {
                ytDlpArgs.push('-f');
                ytDlpArgs.push('bestvideo[height<=1080]+bestaudio/best');
            } else {
                ytDlpArgs.push('-f');
                ytDlpArgs.push('bestvideo[height<=720]+bestaudio/best');
            }
            ytDlpArgs.push('--merge-output-format');
            ytDlpArgs.push('mp4');
        }

        console.log('Commande:', ytDlpArgs.join(' '));

        await ytDlp.execPromise(ytDlpArgs);

        if (!fs.existsSync(outputPath)) {
            throw new Error('Fichier non cree');
        }

        const stats = fs.statSync(outputPath);
        const fileSizeMB = (stats.size / (1024 * 1024)).toFixed(2);

        console.log('Termine:', outputFilename);

        res.json({
            success: true,
            jobId: jobId,
            filename: outputFilename,
            downloadUrl: '/api/download/' + outputFilename,
            filesize: fileSizeMB + ' MB'
        });

        setTimeout(() => {
            if (fs.existsSync(outputPath)) {
                fs.unlinkSync(outputPath);
            }
        }, 3600000);

    } catch (error) {
        console.error('Erreur:', error.message);
        res.status(500).json({ 
            error: 'Erreur conversion', 
            details: error.message 
        });
    }
});

app.get('/api/download/:filename', (req, res) => {
    try {
        const filename = req.params.filename;
        const filePath = path.join(TEMP_DIR, filename);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'Fichier non trouve' });
        }

        console.log('Telechargement:', filename);
        res.download(filePath, filename);

    } catch (error) {
        res.status(500).json({ error: 'Erreur telechargement' });
    }
});

app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        ytdlp: ytDlp ? 'installed' : 'missing'
    });
});

app.listen(PORT, () => {
    console.log('========================================');
    console.log('    STATIX API SERVER - YOUTUBE FIX');
    console.log('========================================');
    console.log('');
    console.log('Serveur: http://localhost:' + PORT);
    console.log('Dossier temp: ' + TEMP_DIR);
    console.log('yt-dlp: ' + (ytDlp ? 'OK' : 'NON TROUVE'));
    console.log('');
    console.log('Fix YouTube 2025 active!');
    console.log('');
});
