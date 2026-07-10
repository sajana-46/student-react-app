import React from 'react'
import NavigationBar from './NavigationBar'
import { useState } from 'react'

const ViewStudent = () => {


  const[data,changeData]=useState(
    [
      {"name":"Arun","admn":"arun12","class":"mca","avatar":"https://www.shutterstock.com/image-photo/passport-photo-portrait-woman-on-260nw-2445591577.jpg"},
      {"name":"surumi","admn":"s23","class":"mca","avatar":"https://www.shutterstock.com/image-photo/passport-photo-portrait-woman-on-260nw-2445591577.jpg"},
      {"name":"hiba","admn":"h215","class":"mca","avatar":"https://www.shutterstock.com/image-photo/passport-photo-portrait-woman-on-260nw-2445591577.jpg"},
      {"name":"amrutha","admn":"a220","class":"mca","avatar":"https://www.shutterstock.com/image-photo/passport-photo-portrait-woman-on-260nw-2445591577.jpg"},
      {"name":"ann","admn":"a210","class":"mca","avatar":"https://www.shutterstock.com/image-photo/passport-photo-portrait-woman-on-260nw-2445591577.jpg"},
      {"name":"anu","admn":"a210","class":"mca","avatar":"https://www.shutterstock.com/image-photo/passport-photo-portrait-woman-on-260nw-2445591577.jpg"},





      
    ]
  )

  return (
    <div>
        <NavigationBar/>
        <div className="container">
          <h2 className="text-center">View Students</h2>
            <div className="row">
                <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                  <div className="row g-3">
                    {data.map(
                      (value,index) =>{
                        return(
                          <div className="col col-12 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-4">
                    <div class="card">
                      <img src={value.avatar} class="card-img-top"style={{ height: "220px",}} alt="..."/>
                      <div class="card-body">
                        <p class="card-text"><strong>Name:</strong> {value.name}</p>
                        <p class="card-text"><strong>Admission Number:</strong>{value.admn}</p>
                        <p class="card-text"><strong>Class/Grade:</strong>{value.class}</p>
                        <span class="badge bg-success">View Details</span>
                      </div>
                </div>
            </div>

                        )

                      }
                    )}


                  
                    
                
                
        </div>
        </div>

    </div>
    </div>
    </div>
    
  )
}

export default ViewStudent