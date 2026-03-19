import React, { Component } from "react";

class App extends Component {

  constructor(props) {
    super(props);

    this.state = {
      Personne: {
        fullName: "Lionel Messi",
        bio: "Footballeur argentin considéré comme l'un des meilleurs joueurs de l'histoire.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Footballeur"
      },
      show: false,
      time: 0
    };
  }

  componentDidMount() {
    // compteur qui augmente chaque seconde
    this.interval = setInterval((prevState) => {
      //this.setState({ time: prevState.time + 1 });
      this.setState((prevState) => ({
                    time: prevState.time + 1
                }));
    }, 1000);
  }

  componentWillUnmount() {
    // nettoyage
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        
        <h1>Profil Personne</h1>

        <button onClick={this.toggleShow}>
          Afficher / Cacher
        </button>

        <h3>Temps écoulé : {this.state.time} secondes</h3>

        {this.state.show && (
          <div style={{
            border: "1px solid black",
            padding: "20px",
            width: "300px",
            margin: "20px auto"
          }}>
            <img 
              src={this.state.Personne.imgSrc} 
              alt="profil" 
              style={{ width: "100%" }} 
            />
            <h2>{this.state.Personne.fullName}</h2>
            <p>{this.state.Personne.bio}</p>
            <p><strong>{this.state.Personne.profession}</strong></p>
          </div>
        )}

      </div>
    );
  }
}

export default App;