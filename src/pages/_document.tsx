import Document, { Html, Head, Main, NextScript } from 'next/document'

// Apply the saved color scheme before first paint. The content also works without JS.
const init = `(function(){
 var root=document.documentElement;
 root.classList.add('js');
 try{var saved=localStorage.getItem('theme');if(saved==='dark'||saved==='light') root.dataset.theme=saved}catch{}
 document.addEventListener('click',function(e){
  if(e.target.closest('#theme')){
    var dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme=dark?'light':'dark';
    try{localStorage.setItem('theme',root.dataset.theme)}catch{}
  }
 });
 function preserveSection(){
  var link=document.querySelector('[data-language]');
  if(link) link.hash=location.hash;
 }
 addEventListener('hashchange',preserveSection);
 document.addEventListener('DOMContentLoaded',preserveSection);
})();`

export default class PortfolioDocument extends Document {
  render() {
    const language = this.props.__NEXT_DATA__.props.pageProps?.lang ?? 'en'
    return (
      <Html lang={language}>
        <Head>
          <meta name="google-site-verification" content="o_nTMVr7OdOXQK-QRp4sSpOacPBcc8z8ROQB-oGF-rg" />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <script dangerouslySetInnerHTML={{ __html: init }} />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
