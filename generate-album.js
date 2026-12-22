const fs = require('node:fs');
const path = require('node:path');

const websiteDirectory = __dirname;
const imageDirectory = path.join(websiteDirectory, 'image');
const outputFile = path.join(websiteDirectory, 'date-album-photos.js');
const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const videoExtensions = new Set(['.mp4', '.webm', '.ogv']);
const albumIds = [
    'first-date',
    'first-movie-date',
    'beach-time',
    'city-light',
    'tierras-altas-dongvalenz-cafe',
    'CWC',
    'Keep Brewing',
    'swimming'
];

const albums = {};
for (const albumId of albumIds) {
    const albumDirectory = path.join(imageDirectory, albumId);
    fs.mkdirSync(albumDirectory, { recursive: true });

    const photos = fs.readdirSync(albumDirectory, { withFileTypes: true })
        .filter(entry => {
            const extension = path.extname(entry.name).toLowerCase();
            return entry.isFile() && (imageExtensions.has(extension) || videoExtensions.has(extension));
        })
        .map(entry => entry.name)
        .sort((first, second) => first.localeCompare(second, undefined, { numeric: true, sensitivity: 'base' }))
        .map(name => {
            const extension = path.extname(name).toLowerCase();
            return {
                src: `./image/${encodeURIComponent(albumId)}/${encodeURIComponent(name)}`,
                type: videoExtensions.has(extension) ? 'video' : 'image'
            };
        });

    albums[albumId] = photos;
}

fs.writeFileSync(
    outputFile,
    `window.dateAlbumPhotos = ${JSON.stringify(albums, null, 2)};\n`,
    'utf8'
);

const mediaCount = Object.values(albums).reduce((total, photos) => total + photos.length, 0);
console.log(`Generated ${Object.keys(albums).length} date album(s) with ${mediaCount} media item(s).`);
