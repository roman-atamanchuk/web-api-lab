import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import CheckIcon from "@mui/icons-material/Check";
import DeleteIcon from "@mui/icons-material/Delete";

const Task = (props) => {
  const priorityColor =
    props.priority === "high"
      ? "error"
      : props.priority === "medium"
        ? "warning"
        : "success";

  return (
    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
      <Card
        sx={{
          backgroundColor: props.done ? "grey.300" : "primary.light",
          borderRadius: 3,
          boxShadow: 4,
          p: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <CardHeader
          title={props.title}
          sx={{
            backgroundColor: "white",
            borderRadius: 2,
            p: 2,
            textAlign: "center",
            "& .MuiCardHeader-title": { fontWeight: 700, fontSize: "1.2rem" },
          }}
        />

        <CardContent sx={{ flexGrow: 1 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 1,
              mb: 2,
            }}
          >
            <Typography component="p" variant="subtitle2" color="white">
              Due: {props.deadline}
            </Typography>
            {props.priority && (
              <Chip
                label={props.priority}
                color={priorityColor}
                size="small"
                sx={{ textTransform: "capitalize", fontWeight: 600 }}
              />
            )}
          </Box>

          <Typography
            component="p"
            variant="subtitle1"
            align="center"
            color="white"
            sx={{ fontStyle: "italic" }}
          >
            {props.description}
          </Typography>
        </CardContent>

        <CardActions
          sx={{
            justifyContent: "space-between",
            p: 2,
          }}
        >
          <Tooltip title={props.done ? "Mark as not done" : "Mark as done"}>
            <Button
              variant="contained"
              size="small"
              color="success"
              startIcon={<CheckIcon />}
              sx={{ textTransform: "none", borderRadius: 5 }}
              onClick={props.markDone}
            >
              Done
            </Button>
          </Tooltip>

          <Tooltip title="Remove this task">
            <Button
              variant="contained"
              size="small"
              color="error"
              startIcon={<DeleteIcon />}
              sx={{ textTransform: "none", borderRadius: 5 }}
              onClick={props.deleteTask}
            >
              Delete
            </Button>
          </Tooltip>
        </CardActions>
      </Card>
    </Grid>
  );
};

export default Task;
