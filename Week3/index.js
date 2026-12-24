import express from 'express';
import { nanoid } from 'nanoid';
import { rateLimit } from 'express-rate-limit';

const shortenLimiter = rateLimit({
    windowMs : 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests, try again in a minute' },

});

const app = express(); // returns an appication object conventionally named as app
app.use(express.json()); // to read the body
const urls = {}
const codes = {}
const count = {}

app.get('/', (req, res) => {
    res.send('hello world');
});
app.get('/ping', (req, res) => {
    res.send('pong');
});

function isValidURL(input) {
    try {
        const u = new URL(input);
        return u.protocol === 'http:' || u.protocol === 'https:';
    } catch {
        return false;
    }
}


app.post('/shorten',shortenLimiter, (req, res) => {
    const url = req.body?.url;

    if (!isValidURL(url)) {
        return res.status(400).json({ error: 'Invalid URL' });
    }


    if (!(url in urls)) {
        urls[url] = nanoid(7);
        codes[urls[url]] = url;
        count[urls[url]] = 0;
        return res.status(201).json({ url, code: urls[url] });
    }
    res.status(200).json({ url, code: urls[url] });
});

app.get('/:code', (req, res) => {
    const site_code = req.params.code;
    if (!(site_code in codes)) {
        return res.status(404).send("Invalid Code");
    }
    count[site_code]++;
    return res.redirect(302, codes[site_code]);

})
app.get('/:code/stats', (req, res) => {
    const site_code = req.params.code;
    if (!(site_code in codes)) {
        return res.status(404).send("Invalid Code");
    }
    return res.status(200).json({ url: codes[site_code], count: count[site_code] });

})
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});