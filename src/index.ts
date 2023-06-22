import express, { Request, Response } from 'express';
import { Link } from './types';
import { readLinks, writeLinks, generateCode } from './store';

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.post('/shorten', (req: Request, res: Response) => {
  const url = req.body?.url;
  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'url is required' });
  }

  const links = readLinks();
  const existing = links.find(l => l.url === url);
  if (existing) {
    return res.json({ code: existing.code, shortUrl: `${req.protocol}://${req.get('host')}/${existing.code}` });
  }

  let code = generateCode();
  while (links.some(l => l.code === code)) {
    code = generateCode();
  }

  const link: Link = { code, url, visits: 0, createdAt: new Date().toISOString() };
  links.push(link);
  writeLinks(links);

  res.json({ code, shortUrl: `${req.protocol}://${req.get('host')}/${code}` });
});

app.get('/:code', (req: Request, res: Response) => {
  const links = readLinks();
  const link = links.find(l => l.code === req.params.code);
  if (!link) {
    return res.status(404).json({ error: 'not found' });
  }
  link.visits++;
  writeLinks(links);
  res.redirect(link.url);
});

app.get('/stats/:code', (req: Request, res: Response) => {
  const links = readLinks();
  const link = links.find(l => l.code === req.params.code);
  if (!link) {
    return res.status(404).json({ error: 'not found' });
  }
  res.json({ url: link.url, visits: link.visits });
});

app.listen(PORT, () => {
  console.log(`url shortener running on http://localhost:${PORT}`);
});
