import React, { Component } from 'react'

export default class NewsItem extends Component {
  getBadgeColor = (category) => {
    const categoryColors = {
      'general': 'bg-secondary',
      'business': 'bg-success',
      'entertainment': 'bg-info',
      'health': 'bg-danger',
      'science': 'bg-warning',
      'sports': 'bg-primary',
      'technology': 'bg-dark'
    };
    return categoryColors[category] || 'bg-secondary';
  }
  
  render() {
    let {title, discription, imageurl, newsurl, date, source, category} = this.props;
    return (
      <div className="my-3">
        <div className="card h-100 shadow-sm hover-shadow">
            <div className="position-relative">
                <span className={`position-absolute top-0 start-50 translate-middle badge rounded-pill ${this.getBadgeColor(category)}`}>
                    {source}
                </span>
                <img src={imageurl ? imageurl : "https://static.vecteezy.com/system/resources/thumbnails/004/216/831/original/3d-world-news-background-loop-free-video.jpg"} 
                     className="card-img-top" 
                     alt="..."
                     style={{height: "200px", objectFit: "cover"}}
                />
            </div>
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{title ? title : ""}...</h5>
                <p className="card-text flex-grow-1">{discription ? discription : ""}...</p>
                <p className="card-text">
                    <small className="text-muted">
                        Published on <span style={{color: "green", fontWeight: "bold"}}>
                            {new Date(date).toGMTString()}
                        </span>
                    </small>
                </p>
                <a href={newsurl} 
                   rel="noreferrer" 
                   target="_blank" 
                   className="btn btn-sm btn-dark mt-auto">
                    Read More <i className="fas fa-arrow-right ms-1"></i>
                </a>
            </div>
        </div>
      </div>
    )
  }
}
