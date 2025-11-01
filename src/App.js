import './App.css';

import React, { Component } from 'react';

import Navbar from './component/Navbar.js';
import News from './component/News.js';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

export default class App extends Component {
  pagesize=10;
  render() {
    return (
        <Router>
          <Navbar/>
          <Routes>
            <Route exact path="/" element={<News key="general" pagesize={this.pagesize} country="us" category="general"/>} />
            <Route exact path="/home" element={<News key="home" pagesize={this.pagesize} country="us" category="general"/>} />
            <Route exact path="/business" element={<News key="business" pagesize={this.pagesize} country="us" category="business"/>} />
            <Route exact path="/entertainment" element={<News key="entertainment" pagesize={this.pagesize} country="us" category="entertainment"/>} />
            <Route exact path="/health" element={<News key="health" pagesize={this.pagesize} country="us" category="health"/>} />
            <Route exact path="/science" element={<News key="science" pagesize={this.pagesize} country="us" category="science"/>} />
            <Route exact path="/sports" element={<News key="sports" pagesize={this.pagesize} country="us" category="sports"/>} />
            <Route exact path="/technology" element={<News key="technology" pagesize={this.pagesize} country="us" category="technology"/>} />
          </Routes>
        </Router>
    )
  }
}
