import styled from "styled-components";

export const MovieCon = styled.div`
  width: 100%;
  height: auto;
  display: flex;
  justify-content: center;


  .entire-wrapper {
    width: 100%;
    height: 10vh;
  }
.carousel-main {
   width: 100%;
  height: 600px;  
   overflow: hidden;
}

.images {
   width: 100%;
  height: 600px;
  max-height: 600px;
  object-fit: contain;
  height: 100%;       
  object-fit: cover;  
   border-radius: 8px; 
}


  .section-wrapper {
    width: 100%;
    height: auto;
    margin-top: 1rem;
  }
  .top-trend {
    color: blue;
    font-weight: bold;
    font-family: Arial, Helvetica, sans-serif;
  }
  .trend-holder {
    width: 100%;
    height: 60vh;
    color: #acacac;
    display: flex;
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .card-trend {
    width: 100%;
    height: 70%;
    background-color: #fff;
  }
  .image-card {
    width: 100%;
    height: 100%;
  }

  .title {
    color: black;
    font-size: 1.1rem;
    text-align: center;
  }
  .year {
    text-align: center;
    color: black;
  }
  .rate-holder {
    display: flex;
    justify-content: center;
  }
  .rate {
    color: black;
  }
  .series-trend {
    color: blue;
  }


  .series-holder {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); /* ✅ responsive grid */
  gap: 1.5rem;
  width: 100%;
}

.series-key-trend {
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.image-card-series {
  width: 100%;
  height: 250px;      
  object-fit: cover;   
}

.title-series {
  color: black;
  font-size: 1rem;
  text-align: center;
  margin: 0.5rem 0;
}

.year-series {
  color: #444;
  font-size: 0.9rem;
  text-align: center;
  margin: 0;
}

.rate-holder-series {
  display: flex;
  justify-content: center;
  margin-bottom: 0.5rem;
}

.rate-series {
  color: black;
  font-weight: bold;
}

`;
