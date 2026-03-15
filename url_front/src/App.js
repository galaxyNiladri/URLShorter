import React,{useState} from 'react';


function App() {
const [url,setUrl] = useState("");
const [shortUrl,setShortUrl] = useState("");
const createShortUrl  = async (url) => {
    await fetch("http://localhost:8000/tiny/",
    {method:"POST",
    headers:{"Content-Type":"application/json;charset=UTF-8"},
    body: JSON.stringify({ url: url }),
}).then((response) => response.json())
.then((data) => setShortUrl(data.shortUrl)).catch((error)=>{console.log(error.message)});
  };
 const handleSubmit = (e) => {
 e.preventDefault();
 createShortUrl(url);
 };
 return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>URL Shortener</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="url"
          placeholder="Enter URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          style={{ padding: "10px", width: "300px" }}
        />
       <br />
       <br />
        <button
          type="submit"
          style={{ padding: "10px 20px", marginLeft: "10px" }}
        >
          Shorten
        </button>
      </form>

      {shortUrl && (
        <div style={{ marginTop: "20px" }}>
          <p>Short URL:</p>
          <a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a>
        </div>
      )}
    </div>
  );
};

export default App;

