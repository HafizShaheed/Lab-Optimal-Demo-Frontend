import React from  "react";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import Select from "@mui/material/Select";
import Checkbox from "@mui/material/Checkbox";
import useFetch from "../../APIs/Get";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};


const ProductLinks = ({ addProduct, setAddProduct }) => {
  const { data } = useFetch(`${process.env.REACT_APP_BASE_URL}/product/main/getLinks`);


  const handleChange = (event) => {
    setAddProduct((prevProduct) => ({
      ...prevProduct,
      links: event.target.value,
    }));
  };

  return (
    <div>
      <div className="row">
        <div className="col-lg-10">
          <form action="" className="productadminform">
            <div className="form-drop">
              <label htmlFor="">Tags</label>
              <FormControl sx={{ m: 1, width: 300 }}>
                <InputLabel id="demo-multiple-checkbox-label">Tags</InputLabel>
                <Select
                labelId="demo-multiple-checkbox-label"
                id="demo-multiple-checkbox"
                multiple
                value={addProduct.links}
                onChange={handleChange}
                input={<OutlinedInput label="Tags" />}
                renderValue={(selected) =>
                  selected
                    .map((selectedId) => data?.data.find((item) => item.id === selectedId)?.name)
                    .join(', ')
                }
                MenuProps={MenuProps}
              >
                {data?.data.map((item) => (
                  <MenuItem key={item.id} value={item.id}>
                    <Checkbox checked={addProduct.links.includes(item.id)} />
                    <ListItemText primary={item.name} />
                  </MenuItem>
                ))}
              </Select>
              </FormControl>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductLinks;
