import images from './Image'

const App = () => {
  return (

    <div className="gallery">
      {images.map((image) => (
        <div className="image-card" key={image.alt}>

          <img src={image.src} alt={image.alt} />

          <h3 className="image-card-title">{image.title}</h3>

          <p className="image-card-description">{image.description}</p>

        </div>
      ))}
    </div>
  )
}





export default App

