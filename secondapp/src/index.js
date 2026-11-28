import React from 'react';
import ReactDOM from 'react-dom';
import Header from './component/Header';
import Footer from './component/Footer';
import Home from './component/Home';
import Post from './component/Post';
import Profile from './component/Profile';
import {BrowserRouter, Route} from 'react-router-dom';

ReactDOM.render(
  <BrowserRouter>
  <div>
    <Header/>
    <Route path="/" component={Home}/>
    <Route path="/post" component={Post}/>
      <Route path="/profile" component={Profile}/>
    <Footer/>

  </div>
  </BrowserRouter>, document.getElementById('root')
)


