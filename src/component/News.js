import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";
export default class News extends Component {
    static defaultProps = {
      country: 'us',
      pagesize: 3,
      category:"general",

    }
    static propTypes = {
      country: PropTypes.string,
      pagesize: PropTypes.number,
      category: PropTypes.string,
    }
    capitalizeFirstLetter = (string) =>{
          return string.charAt(0).toUpperCase() + string.slice(1);
    }
    constructor(props){
        super(props);
        this.state = {
            articles: [],
            loading: false,
            page:1,
            totalResults:0
        }
        document.title = `${this.capitalizeFirstLetter(this.props.category)} - NewsMonkey `;
    }
    
    async updatenews(page = this.state.page){
        this.setState({loading:true});
        try {
            const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${process.env.REACT_APP_NEWS_API_KEY}&page=${page}&pageSize=${this.props.pagesize}`;
            const data = await fetch(url);
            const parsedData = await data.json();
            if (parsedData && Array.isArray(parsedData.articles)) {
                this.setState({
                  articles : parsedData.articles,
                  totalResults: parsedData.totalResults || 0,
                  loading:false,
                  page: page
                });
            } else {
                console.error("Unexpected API response:", parsedData);
                this.setState({ articles: [], totalResults: 0, loading:false, page: page });
            }
        } catch (err) {
            console.error("Fetch error:", err);
            this.setState({ articles: [], totalResults: 0, loading:false });
        }
    }
    async componentDidMount() {
        await this.updatenews();
    }

    // handlePrevClick = async() =>{
    //     const newPage = Math.max(1, this.state.page - 1);
    //     await this.updatenews(newPage);
        
    // }
    // handleNextClick = async() =>{
    //     const maxPage = Math.ceil((this.state.totalResults || 0) / this.props.pagesize) || 1;
    //     const newPage = Math.min(maxPage, this.state.page + 1);
    //     if (newPage !== this.state.page) {
    //       await this.updatenews(newPage);
    //     }
    // }
    fetchMoreData = async () => {
      this.setState({page:this.state.page + 1,loading:true})
      try{
            const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${process.env.REACT_APP_NEWS_API_KEY}&pageSize=${this.props.pagesize}`;
            const data = await fetch(url);
            const parsedData = await data.json();
            if (parsedData && Array.isArray(parsedData.articles)) {
                this.setState(prev => ({
                  articles : prev.articles.concat(parsedData.articles),
                  totalResults: parsedData.totalResults || 0,
                  loading: false
            }));
            } else {
                console.error("Unexpected API response:", parsedData);
                this.setState({ loading:false });
            }
          }catch (err) {
            console.error("Fetch error:", err);
            this.setState({ loading: false });
          }
    };
  render() {
   
    return (
     <>
        <h1 className="text-center mb-4">NewsMonkey - Top {this.capitalizeFirstLetter(this.props.category)} Headlines</h1>
        {this.state.loading && <Spinner />}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<Spinner/>}
        >
        <div className="container">
          <div className="row gy-4">
              {this.state.articles.map((element)=>{ 
                      return (
                        <div className="col-lg-4 col-md-6" key={element.url}>
                          <NewsItem 
                            title={element.title ? element.title.slice(0, 45) : ""} 
                            discription={element.description ? element.description.slice(0, 88) : ""} 
                            imageurl={element.urlToImage} 
                            newsurl={element.url} 
                            date={element.publishedAt}
                            source={element.source.name}
                            category={this.props.category} 
                          />
                        </div>
                      );
              })}
          </div>
        </div>
        </InfiniteScroll>
        {/* <div className="container d-flex justify-content-between mt-4">
          <button disabled={this.state.page <= 1} type="button" className='btn btn-dark px-4' onClick={this.handlePrevClick}><i className="fas fa-arrow-left me-2"></i>Previous</button>
          <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pagesize)}  type="button" className='btn btn-dark px-4' onClick={this.handleNextClick}>Next<i className="fas fa-arrow-right ms-2"></i></button>
        </div> */}
      </>
    );
  }
}
