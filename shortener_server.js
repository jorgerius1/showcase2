
/**
 * Simple shortener for sc.fans.la style links
 * Run:  node shortener_server.js
 */
import express from 'express';
import crypto from 'crypto';
import cookieParser from 'cookie-parser';

const app = express();
app.use(cookieParser());

// Demo storage
const links = new Map([
  ['john/top', { type:'showcase', target:'https://modelfeed.com/john/top-blondes', defaultAff:'john' }],
  ['john/daily', { type:'showcase', target:'https://modelfeed.com/john/daily', defaultAff:'john_ig' }],
  ['m/valentina', { type:'model', target:'https://fans.la/model/valentina', defaultAff:'john' }],
]);

const CLICK_SECRET = process.env.CLICK_SECRET || 'dev_secret';

function signClick(aff, slug){
  const ts = Date.now().toString();
  const raw = `${aff}:${slug}:${ts}:${crypto.randomBytes(6).toString('hex')}`;
  const sig = crypto.createHmac('sha256', CLICK_SECRET).update(raw).digest('hex').slice(0,16);
  return Buffer.from(`${raw}:${sig}`).toString('base64url');
}

app.get('/:a/:b', (req, res) => {
  const slug = `${req.params.a}/${req.params.b}`;
  handleRedirect(slug, req, res);
});

app.get('/m/:handle', (req, res) => {
  const slug = `m/${req.params.handle}`;
  handleRedirect(slug, req, res);
});

function handleRedirect(slug, req, res){
  const rec = links.get(slug);
  if(!rec){ return res.status(404).send('Short link not found'); }

  const aff = (req.query.aff && String(req.query.aff)) || rec.defaultAff;
  const clickId = signClick(aff, slug);

  // Compose final target with aff/click
  let target = rec.target;
  const hasQuery = target.includes('?');
  target += (hasQuery?'&':'?') + `aff=${encodeURIComponent(aff)}&click=${encodeURIComponent(clickId)}`;

  // Set cookies
  res.cookie('aff_id', aff, { httpOnly:false, sameSite:'lax', maxAge:31536000000, path:'/' });
  res.cookie('last_click_id', clickId, { httpOnly:false, sameSite:'lax', maxAge:86400000, path:'/' });

  // 302 redirect
  res.set('Cache-Control','no-store');
  return res.redirect(302, target);
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log('Shortener running on :'+PORT));
