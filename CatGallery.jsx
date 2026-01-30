function CatGallery({ cats }) {
  return (
    <div className="grid">
      {cats.map((cat) => (
        <div key={cat.id} className="card">
          <img src={cat.url} alt="cat" />
        </div>
      ))}
    </div>
  );
}

export default CatGallery;




