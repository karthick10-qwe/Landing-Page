import "./ServiceCard.scss";

import { Card,CardContent,Typography,Box } from "@mui/material";

import VideocamIcon from "@mui/icons-material/Videocam";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import FolderSharedIcon from "@mui/icons-material/FolderShared";
import SmartToyIcon from "@mui/icons-material/SmartToy";

const ServiceCard = ({ service }) => {

  const iconMap = {
    videocam: <VideocamIcon />,
    calendar_month: <CalendarMonthIcon />,
    monitor_heart: <MonitorHeartIcon />,
    folder_shared: <FolderSharedIcon />,
    smart_toy: <SmartToyIcon />,
  };

  return (
    <Card className="service-card">

      <CardContent>

        <Box className="service-icon">
          {iconMap[service.icon]}
        </Box>

        <Typography
          variant="h6"
          className="service-title"
        >
          {service.title}
        </Typography>

        <Typography
          variant="body2"
          className="service-description"
        >
          {service.description}
        </Typography>

      </CardContent>

    </Card>
  );
};

export default ServiceCard;