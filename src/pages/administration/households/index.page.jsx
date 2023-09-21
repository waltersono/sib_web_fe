import React, { useEffect, useState } from "react";
import PageHeader from "../../../components/page_header.component";
import { Link } from "react-router-dom";
import Alert from "../../../components/alert.component";
import SectionContent from "../../../layouts/section_content.layout";
import Column from "../../../layouts/column.component";
import Row from "../../../layouts/row.component";
import CardHeader from "../../../components/card/card_header.component";
import CardBody from "../../../components/card/card_body.component";
import CardFooter from "../../../components/card/card_footer.component";
import Card from "../../../components/card/card.component";
import Table from "../../../components/table/table.component";
import TableHeader from "../../../components/table/table_header.component";
import TableHead from "../../../components/table/table_head.component";
import TableBody from "../../../components/table/table_body.component";
import TableRow from "../../../components/table/table_row.component";
import TableData from "../../../components/table/table_data.component";
import ButtonLink from "../../../components/button/button_link.component";
import Button from "../../../components/button/button.component";
import FormInput from "../../../components/form/form_input.component";
import useFetch from "../../../hooks/use_fetch.hook";
import FormSelect from "../../../components/form/form_select.component";
import Validation from "../../../utils/validation.util";
import HOUSEHOLD_FIELDS_DATA from "../../../data/household_fields.data";
import Form from "../../../components/form/form.component";
import { useSelector } from "react-redux";
const resource = "households";
const HouseholdsIndex = () => {
  const token = useSelector((state) => state.user.token);
  const [isLoading, setIsLoading] = useState(false);
  const [queryString, setQueryString] = useState("");
  const [formValues, setFormValues] = useState({
    field: "",
    value: "",
  });
  const [formValidation, setFormValidation] = useState({
    field: "",
    value: "",
  });
  const [searchValues, setSearchValues] = useState({
    terraCode: "",
    province: "",
    district: "",
    adminPost: "",
    locality: "",
    village: "",
    hhCode: "",
    firstName: "",
    lastName: "",
    teamId: "",
    program: "",
    statusCode: "",
  });

  const [searchValidation, setSearchValidation] = useState({
    teamId: "",
  });

  const [alert, setAlert] = useState({
    type: "success",
    message: "Agregado Familiar removido com sucesso",
    isVisible: false,
  });
  const [modal, setModal] = useState({
    isVisible: false,
  });
  const [filter, setFilter] = useState({
    shouldFilter: false,
    field: "",
    value: "",
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    lastPage: 1,
    data: [],
    total: 0,
  });
  const [deleteItem, setDeleteItem] = useState({
    selectedItemId: 0,
    shouldDelete: false,
  });

  const options = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const [isLoadingTeams, teams] = useFetch(
    `${process.env.REACT_APP_API_URL}/teams?status_code=02`,
    options
  );

  useEffect(() => {
    if (searchValues.teamId !== "") {
      _fetchResource();
    }
  }, [pagination.currentPage, filter.shouldFilter]);

  const _fetchResource = async (queryString) => {
    setIsLoading(true);

    const url = `${process.env.REACT_APP_API_URL}/${resource}?page=${pagination.currentPage}&${queryString}`;

    try {
      const result = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await result.json();

      if (data.status === "success") {
        setPagination({
          currentPage: data.data.current_page,
          lastPage: data.data.last_page,
          data: data.data.data,
          total: data.data.total,
        });
      } else {
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const _onChangePageHandler = (direction) => {
    let currentPage = pagination.currentPage;

    if (direction === "next" && pagination.currentPage < pagination.lastPage) {
      currentPage += 1;
    } else if (direction === "previous" && pagination.currentPage > 1) {
      currentPage -= 1;
    }

    setPagination((currentValues) => {
      return { ...currentValues, currentPage: currentPage };
    });
  };

  const _isSearchFormValid = () => {
    let isValid = true;
    const formErrors = {
      teamId: "",
    };

    if (Validation.isEmpty(searchValues.teamId)) {
      isValid = false;
      formErrors.teamId = "Equipe invalida";
    } else {
      formErrors.teamId = "";
    }
    setSearchValidation(formErrors);
    return isValid;
  };

  const _isUpdateFormValid = () => {
    let isValid = true;
    const formErrors = {
      field: "",
      value: "",
    };

    if (Validation.isEmpty(formValues.field)) {
      isValid = false;
      formErrors.field = "Campo invalido";
    } else {
      formErrors.field = "";
    }

    if (Validation.isEmpty(formValues.value)) {
      isValid = false;
      formErrors.value = "Valor invalido";
    } else {
      formErrors.value = "";
    }
    setFormValidation(formErrors);
    return isValid;
  };

  const _onSearchHandler = () => {
    let currentQueryString = "";
    let index = 0;

    if (searchValues.teamId !== "") {
      currentQueryString += `team_id=${searchValues.teamId}`;
    }
    if (searchValues.terraCode !== "") {
      currentQueryString += `&like[${index}]=terra_code,${searchValues.terraCode}`;
      index++;
    }
    if (searchValues.province !== "") {
      currentQueryString += `&like[${index}]=province,${searchValues.province}`;
      index++;
    }
    if (searchValues.district !== "") {
      currentQueryString += `&like[${index}]=district,${searchValues.district}`;
      index++;
    }
    if (searchValues.adminPost !== "") {
      currentQueryString += `&like[${index}]=administrative_post,${searchValues.adminPost}`;
      index++;
    }
    if (searchValues.locality !== "") {
      currentQueryString += `&like[${index}]=locality,${searchValues.locality}`;
      index++;
    }
    if (searchValues.village !== "") {
      currentQueryString += `&like[${index}]=village,${searchValues.village}`;
      index++;
    }
    if (searchValues.hhCode !== "") {
      currentQueryString += `&like[${index}]=hh_code,${searchValues.hhCode}`;
      index++;
    }

    if (searchValues.program !== "") {
      currentQueryString += `&like[${index}]=program,${searchValues.program}`;
      index++;
    }

    if (searchValues.firstName !== "") {
      currentQueryString += `&like[${index}]=first_name,${searchValues.firstName}`;
      index++;
    }

    if (searchValues.lastName !== "") {
      currentQueryString += `&like[${index}]=last_name,${searchValues.lastName}`;
      index++;
    }

    if (searchValues.program !== "") {
      currentQueryString += `&like[${index}]=program,${searchValues.program}`;
      index++;
    }

    if (!_isSearchFormValid()) return;

    setQueryString(currentQueryString);
    _fetchResource(currentQueryString);
  };

  const _onChangeHandler = (e) => {
    setSearchValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const _onChangeFormValuesHandler = (e) => {
    setFormValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const _onExportHandler = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/export?${queryString}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          method: "GET",
        }
      );

      const blob = await response.blob();

      const file = window.URL.createObjectURL(blob);

      window.location.assign(file);
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const _onUpdateHandler = async () => {
    if (!_isUpdateFormValid()) return;

    setIsLoading(true);

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/mass_update?page=1&${queryString}`,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "PATCH",
          body: JSON.stringify({
            field: formValues.field,
            value: formValues.value,
          }),
        }
      );

      const data = await response.json();

      if (data.status === "success") {
        setAlert({
          type: "success",
          message: data.message,
          isVisible: true,
        });

        _fetchResource(queryString);
      } else {
        setAlert({
          type: "warning",
          message: data.message,
          isVisible: true,
        });
      }

      console.log(data);
    } catch (e) {
      console.log(e);
      setAlert({
        type: "danger",
        message: e.message,
        isVisible: true,
      });
    } finally {
      setIsLoading(false);
      setModal({ isVisible: false });
    }
  };

  const _onClearHandler = () => {
    setFormValues({
      terraCode: "",
      province: "",
      district: "",
      adminPost: "",
      locality: "",
      village: "",
      hhCode: "",
      firstName: "",
      lastName: "",
      teamId: "",
      program: "",
      statusCode: "",
    });
    setFormValidation({
      teamId: "",
    });
  };

  const _onToggleModalHandler = () => {
    if (modal.isVisible) {
      setModal({ isVisible: false });
    } else {
      setModal({ isVisible: true });
    }
  };

  return (
    <React.Fragment>
      <PageHeader title={"Agregado Familiars"} showLoader={isLoading}>
        <ButtonLink
          to={`/${resource}/import`}
          typeClass="success"
          icon="upload"
          title="Importar"
        />{" "}
      </PageHeader>

      <Modal
        show={modal.isVisible}
        onDismiss={_onToggleModalHandler}
        onSubmit={_onUpdateHandler}
        onChange={_onChangeFormValuesHandler}
        formValues={formValues}
        formValidation={formValidation}
      />

      <SectionContent>
        <Row>
          <Column classNames={"col-md-12"}>
            {alert.isVisible && (
              <Alert type={alert.type} message={alert.message} />
            )}
          </Column>
        </Row>
        <Card type={"info"}>
          <CardBody>
            <Row>
              <Column classNames={"col-md-3"}>
                <FormSelect
                  label={"Equipe"}
                  id={"teamId"}
                  name={"teamId"}
                  value={searchValues.teamId}
                  onChange={_onChangeHandler}
                  options={teams}
                  error={searchValidation.teamId}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Codigo de Territorio"}
                  id={"terraCode"}
                  name={"terraCode"}
                  value={searchValues.terraCode}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza o codigo de territorio"}
                  type={"search"}
                  error={""}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Provincia"}
                  id={"province"}
                  name={"province"}
                  value={searchValues.province}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza nome da provincia"}
                  type={"search"}
                  error={""}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Distrito"}
                  id={"district"}
                  name={"district"}
                  value={searchValues.district}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza nome do distrito"}
                  type={"search"}
                  error={""}
                />
              </Column>
            </Row>
            <Row>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Posto Administrativo"}
                  id={"adminPost"}
                  name={"adminPost"}
                  value={searchValues.adminPost}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza o posto administrativo"}
                  error={""}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Localidade"}
                  id={"locality"}
                  name={"locality"}
                  value={searchValues.locality}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza a localidade"}
                  type={"search"}
                  error={""}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Bairro/Povoado"}
                  id={"village"}
                  name={"village"}
                  value={searchValues.village}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza nome do bairro/povoado"}
                  type={"search"}
                  error={""}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Codigo AF"}
                  id={"hhCode"}
                  name={"hhCode"}
                  value={searchValues.hhCode}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza o codigo de AF"}
                  type={"search"}
                  error={""}
                />
              </Column>
            </Row>
            <Row>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Nome"}
                  id={"firstName"}
                  name={"firstName"}
                  value={searchValues.firstName}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza nome"}
                  error={""}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Apelido"}
                  id={"lastName"}
                  name={"lastName"}
                  value={searchValues.lastName}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza apelido"}
                  error={""}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Programa"}
                  id={"program"}
                  name={"program"}
                  value={searchValues.program}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza o programa"}
                  type={"search"}
                  error={""}
                />
              </Column>
            </Row>
            <Row>
              <Column classNames={"col-md-3"}>
                <Button
                  type={"button"}
                  icon={"magnifying-glass"}
                  title={"Pesquisar"}
                  typeClass={"light"}
                  onClick={_onSearchHandler}
                />
                <Button
                  type={"button"}
                  icon={"refresh"}
                  title={"Limpar"}
                  typeClass={"light"}
                  onClick={_onClearHandler}
                />
              </Column>
            </Row>
          </CardBody>
        </Card>

        <Row>
          <Column classNames={"col-md-12"}>
            <Card type={"light"}>
              <CardHeader
                title={`Agregado Familiars Registados ${pagination.total}`}
              >
                <Button
                  type={"button"}
                  title={"Export"}
                  icon={"download"}
                  typeClass={"success"}
                  onClick={_onExportHandler}
                />{" "}
                <Button
                  type={"button"}
                  title={"Actualizar"}
                  icon={"save"}
                  typeClass={"info"}
                  onClick={_onToggleModalHandler}
                />{" "}
                <Button
                  type={"button"}
                  title={"Remover"}
                  icon={"trash"}
                  typeClass={"danger"}
                />
              </CardHeader>

              <CardBody classNames={"table-responsive p-0"}>
                <Table classNames={"table-hover text-nowrap"}>
                  <TableHeader>
                    <TableHead content={"#"} />
                    <TableHead content={"Codigo Territorio"} />
                    <TableHead content={"Provincia"} />
                    <TableHead content={"Distrito"} />
                    <TableHead content={"Posto Admin"} />
                    <TableHead content={"Localidade"} />
                    <TableHead content={"Bairro/Povoado"} />
                    <TableHead content={"Codigo AF"} />
                    <TableHead content={"Nome"} />
                    <TableHead content={"Apelido"} />
                    <TableHead content={"Programa"} />
                  </TableHeader>
                  <TableBody>
                    {pagination.data.length === 0 ? (
                      <TableRow>
                        <TableData
                          content={"Resultados nao encontrados"}
                          colspan={"100"}
                        />
                      </TableRow>
                    ) : null}
                    {pagination.data.map((data, index) => {
                      return (
                        <TableRow key={data.id}>
                          <TableData content={index + 1} />
                          <TableData content={data.terra_code} />
                          <TableData content={data.province} />
                          <TableData content={data.district} />
                          <TableData content={data.administrative_post} />
                          <TableData content={data.locality} />
                          <TableData content={data.village} />
                          <TableData content={data.hh_code} />
                          <TableData content={data.first_name} />
                          <TableData content={data.last_name} />
                          <TableData content={data.program} />
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardBody>
              <CardFooter>
                <div className="card-tools">
                  <span className="pagination-status text-bold">
                    Pagina {pagination.currentPage}/{pagination.lastPage}
                  </span>
                  <ul className="pagination pagination-sm float-right">
                    <li className="page-item">
                      <button
                        type="button"
                        className="page-link"
                        onClick={() => {
                          _onChangePageHandler("previous");
                        }}
                      >
                        «
                      </button>
                    </li>
                    <li className="page-item">
                      <button
                        type="button"
                        className="page-link"
                        onClick={() => {
                          _onChangePageHandler("next");
                        }}
                      >
                        »
                      </button>
                    </li>
                  </ul>
                </div>
              </CardFooter>
            </Card>
          </Column>
        </Row>
      </SectionContent>
    </React.Fragment>
  );
};

const Modal = ({
  show,
  onDismiss,
  onSubmit,
  formValues,
  formValidation,
  onChange,
}) => {
  return (
    <div
      className={`modal fade ${show ? "show" : ""}`}
      id="modal-default"
      style={{ paddingRight: "17px", display: show ? "block" : "none" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h4 className="modal-title">Actualizar Dados</h4>
            <button
              type="button"
              className="close"
              data-dismiss="modal"
              aria-label="Close"
              onClick={onDismiss}
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="modal-body">
            <Form>
              <FormSelect
                id={"field"}
                name={"field"}
                label={"Campo"}
                options={HOUSEHOLD_FIELDS_DATA}
                value={formValues.field}
                onChange={onChange}
                error={formValidation.field}
              />
              <FormInput
                label={"Valor"}
                id={"value"}
                name={"value"}
                value={formValues.value}
                onChange={onChange}
                error={formValidation.value}
              />
            </Form>
          </div>
          <div className="modal-footer justify-content-between">
            <button
              type="button"
              className="btn btn-sm bg-gradient-default"
              data-dismiss="modal"
              onClick={onDismiss}
            >
              Sair
            </button>
            <button
              type="button"
              className="btn btn-sm bg-gradient-primary"
              onClick={onSubmit}
            >
              Actualizar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HouseholdsIndex;
