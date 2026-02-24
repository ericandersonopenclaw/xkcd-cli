#!/usr/bin/env node

// xkcd - Fetch xkcd comics
// Usage: xkcd [comic-num|"random"|"latest"]

const https = require('https');

function fetchComic(num) {
  const url = num === 'latest' 
    ? 'https://xkcd.com/info.0.json'
    : `https://xkcd.com/${num}/info.0.json`;
    
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function main() {
  let arg = process.argv[2];
  
  if (!arg || arg === 'latest') {
    const comic = await fetchComic('latest');
    console.log(`\n#${comic.num}: ${comic.title}`);
    console.log(`${comic.alt}\n`);
    console.log(comic.img);
  } else if (arg === 'random') {
    const num = Math.floor(1 + Math.random() * 2800);
    const comic = await fetchComic(num);
    console.log(`\n#${comic.num}: ${comic.title}`);
    console.log(`${comic.alt}\n`);
    console.log(comic.img);
  } else {
    const comic = await fetchComic(arg);
    console.log(`\n#${comic.num}: ${comic.title}`);
    console.log(`${comic.alt}\n`);
    console.log(comic.img);
  }
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});