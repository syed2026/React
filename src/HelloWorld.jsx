import React, { Component } from "react";

class HelloWorld extends Component {
  render() {
    return <h1>Hello, {this.props.name}! Welcome to React CW08.</h1>;
  }
}

export default HelloWorld;