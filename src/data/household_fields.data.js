import SelectItem from "../models/select_item.model";
const HOUSEHOLD_FIELDS_DATA = [
  new SelectItem("province", "Provincia"),
  new SelectItem("district", "Distrito"),
  new SelectItem("administrative_post", "Posto Administrativo"),
  new SelectItem("locality", "Localidade"),
  new SelectItem("village", "Bairro/Povoado"),
  new SelectItem("hh_code", "Codigo AF"),
  new SelectItem("first_name", "Nome"),
  new SelectItem("last_name", "Apelido"),
  new SelectItem("program", "Programa"),
  new SelectItem("status_code", "Estado"),
];

export default HOUSEHOLD_FIELDS_DATA;
