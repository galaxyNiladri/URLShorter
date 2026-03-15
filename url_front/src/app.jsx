import React,{useEffect,useState} from 'react';


function app(){
const [url,setUrl] = useState("");
const [shortUrl, setShortUrl] = useState("");
const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://127.0.0.1:8000/tiny/",
    {method:"POST",
    headers:{"Content-Type":"application/json",},
    body: JSON.stringify({ url: url }),
});
    const data = await response.json();
    setShortUrl(data.short_url);
  };
 return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>URL Shortener</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="url"
          placeholder="Enter URL"
          value={inurl}
          onChange={(e) => setUrl(e.target.value)}
          required
          style={{ padding: "10px", width: "300px" }}
        />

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
          <a href={shortUrl}>{shortUrl}</a>
        </div>
      )}
    </div>
  );
}

export default App;

