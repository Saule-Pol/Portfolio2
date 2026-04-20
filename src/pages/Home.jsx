import frog from '../../images/frog.jpg'
function Home() {
  return (
    <div className="home">
      <div className="home-image">
        <img
  src={frog}
  alt="Photo"
/>
      </div>

      <div className="home-text">
        <h1>My Portfolio</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit enim harum eligendi sapiente doloremque, magnam expedita perferendis, ad vitae dicta, dolor hic iure aspernatur? Laboriosam rerum natus illum! Porro, iure.
        </p>
        <button>Explore more</button>
      </div>
    </div>
  );
}

export default Home;