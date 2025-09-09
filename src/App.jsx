import React, { Component } from "react";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Jane Doe",
        bio: "A passionate software developer who loves React.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Frontend Developer",
      },
      shows: true,
      timeSinceMount: 0,
    };
    this.timer = null;
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h1>Class Component with Lifecycle</h1>
        <button onClick={this.toggleShow}>
          {this.state.shows ? "Hide Profile" : "Show Profile"}
        </button>

        {this.state.shows && (
          <div style={{ marginTop: "20px" }}>
            <h2>{this.state.Person.fullName}</h2>
            <p>{this.state.Person.bio}</p>
            <img
              src={this.state.Person.imgSrc}
              alt="Profile"
              style={{ width: "150px", borderRadius: "10px" }}
            />
            <p>
              <strong>Profession:</strong> {this.state.Person.profession}
            </p>
          </div>
        )}

        <p style={{ marginTop: "20px", fontWeight: "bold" }}>
          Time since component mounted: {this.state.timeSinceMount} seconds
        </p>
      </div>
    );
  }
}
