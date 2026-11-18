import Button from './Button'
function Navbar(){

return(
<nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <img src="logo.webp" style={{width:"90px",height:"80px"}}></img>
    <a className="navbar-brand" href="#"><i><b>LITTLE CHAMPS KIDS SCHOOL<br></br>Play . Learn . Grow</b></i></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav">
        <a className="nav-link active" aria-current="page" href="#">Home</a>
        <a className="nav-link" href="#">About us</a>
        <a className="nav-link" href="#">Admission</a>
        <a className="nav-link" href="#">Our Programs</a>
        <a className="nav-link" href="#">Gallery</a>
        <a className="nav-link disabled" aria-disabled="true">Contact</a>
      </div>
    </div>
    <Button />
  </div>
</nav>
 )
}
export default Navbar