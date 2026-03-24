import React, { useState, useEffect } from "react";
import {
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Typography,
  Button,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";

const Notification = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);

  // Function to load notifications from localStorage
  const loadNotifications = () => {
    const storedNotifications =
      JSON.parse(localStorage.getItem("notifications")) || [];
    setNotifications(storedNotifications);
    setNotificationCount(storedNotifications.length);
  };

  useEffect(() => {
    loadNotifications();

    // Add a custom event listener for notification updates
    const handleNotificationUpdate = () => {
      loadNotifications();
    };

    window.addEventListener("notifications-updated", handleNotificationUpdate);

    return () => {
      window.removeEventListener(
        "notifications-updated",
        handleNotificationUpdate
      );
    };
  }, []);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClear = () => {
    setNotifications([]);
    setNotificationCount(0);
    localStorage.removeItem("notifications");
    setAnchorEl(null);

    // Dispatch the custom event to force notification refresh
    window.dispatchEvent(new Event("notifications-updated"));
  };

  return (
    <div>
      <IconButton
        style={{
          color: "white",
          margin: "3px 6px 8px 0px",
        }}
        onClick={handleOpen}
      >
        <Badge badgeContent={notificationCount || 0} color="secondary">
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        {notifications && notifications.length > 0 ? (
          notifications.map((notification, index) => (
            <MenuItem key={index}>
              <Typography variant="body2">{notification}</Typography>
            </MenuItem>
          ))
        ) : (
          <MenuItem>
            <Typography variant="body2">No notifications</Typography>
          </MenuItem>
        )}
        {notifications.length > 0 && (
          <MenuItem>
            <Button onClick={handleClear} variant="contained" color="secondary">
              Clear Notifications
            </Button>
          </MenuItem>
        )}
      </Menu>
    </div>
  );
};

export default Notification;
