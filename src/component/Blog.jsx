import React from 'react'

const Blog = () => {

const blogdata=[
    {

        id:1,
        imgsrc:"https://downtown.nop-station.com/images/thumbs/0003772_new-online-store-is-open_800.webp",
        title:"Blog Title Here",
        description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Volutpat mattis ipsum turpis elit elit scelerisque egestas mu.",
        date:"20 Jan 2023"
    },

 {

        id:2,
        imgsrc:"https://downtown.nop-station.com/images/thumbs/0003773_nopcommerce-new-release_800.webp",
        title:"Blog Title Here",
        description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Volutpat mattis ipsum turpis elit elit scelerisque egestas mu.",
        date:"20 Jan 2023"
    },
     {

        id:3,
        imgsrc:"https://downtown.nop-station.com/images/thumbs/0003775_about-nopcommerce_800.webp",
        title:"Blog Title Here",
        description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Volutpat mattis ipsum turpis elit elit scelerisque egestas mu.",
        date:"20 Jan 2023"
    }
]



  return (
<>
<div className="container">
    <h2 class="mainheading"><strong>Blogs</strong></h2>
<div className='blog_wrapper'>

{blogdata.map(item =>(




  <div className="blog_card" key={item.id}>
  <img
    src={item.imgsrc}
    alt="blogimage"
    className="blog_image"
  />

  <div className="blog_info">
    <h3 className="blog_title">{item.title}</h3>
    <p className="blog_description">{item.description}</p>
    <p className="blog_date">{item.date}</p>
  </div>
</div>

))}
  

</div>


      </div>
    </>
  )
}

export default Blog
