import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
export default function InfoBox({ info }) {
    const INIT_URL = "https://media.istockphoto.com/id/2165741070/photo/scenic-views-of-mumbai-india.jpg?s=1024x1024&w=is&k=20&c=vGVGcLSDlzrk7bnVrNbDtzcMPK202OgflYhmn9jg4Io=";

    const COLD_URL="https://image.shutterstock.com/image-photo/winter-forest-south-park-sofia-260nw-2483073899.jpg";
    const HOT_URL="https://www.northlincs.gov.uk/wp-content/uploads/2019/07/Sunshine-for-web.jpg";
    const RAIN_URL="https://img.freepik.com/free-photo/weather-effects-composition_23-2149853295.jpg";

    return (
    <div className="InfoBox">
    <div className='cardContainer'>
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
        </Typography>
        <Typography variant="body2" color='text.secondary' component="span">
          <p>Temperature = {info.temp}&deg;C</p>
          <p>Min Temperature = {info.tempMin}&deg;C</p>
          <p>Max Temperature = {info.tempMax}&deg;C</p>
          <p>Humidity = {info.humidity}</p>
          <p>The weather can be described as <i>{info.weather}</i> and feels like {info.feelsLike}&deg;C</p>
        </Typography>
      </CardContent>
    </Card>
    </div>
    </div>
  );
}