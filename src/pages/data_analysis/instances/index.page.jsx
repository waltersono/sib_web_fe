import React, { useEffect, useState } from "react";
import PageHeader from "../../../components/page_header.component";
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

const resource = "instances";

const InstancesIndex = () => {
  const token = useSelector((state) => state.user.token);
  const [isLoading, setIsLoading] = useState(false);
  const [queryString, setQueryString] = useState("");
  const [technicians, setTechnicians] = useState([]);
  const [fields, setFields] = useState([]);
  const [searchFields, setSearchFields] = useState([]);
  const [searchFieldValues, setSearchFieldValues] = useState([]);

  const [formValues, setFormValues] = useState({
    field: "",
    value: "",
  });

  const [formValidation, setFormValidation] = useState({
    field: "",
    value: "",
  });

  const [searchValues, setSearchValues] = useState({
    teamId: "",
    formId: "",
    formKey: "",
    createdAt: "",
    technicianId: "",
    formName: "",
    data: [],
    field: "",
    fieldValue: "",
  });

  const [searchValidation, setSearchValidation] = useState({
    teamId: "",
    formId: "",
    formKey: "",
    createdAt: "",
    technicianId: "",
    formName: "",
    field: "",
    fieldValue: "",
  });

  const [alert, setAlert] = useState({
    type: "",
    message: "",
    isVisible: false,
  });
  const [modal, setModal] = useState({
    isVisible: false,
  });

  const [pagination, setPagination] = useState({
    currentPage: 1,
    lastPage: 0,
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

  const [isLoadingForm, forms] = useFetch(
    `${process.env.REACT_APP_API_URL}/forms`,
    options
  );

  const _fetchTechnicians = async (teamId) => {
    setIsLoading(true);

    const url = `${process.env.REACT_APP_API_URL}/team_users?team_id=${teamId}`;

    try {
      const result = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await result.json();

      if (data.status === "success") {
        const users = data.data.map((element) => {
          element.user.designation = `${element.user.first_name} ${element.user.last_name}`;
          return element.user;
        });

        setTechnicians(users);
      } else {
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const _fetchFields = async () => {
    setIsLoading(true);

    const url = `${process.env.REACT_APP_API_URL}/fields?sort=designation&form_id=${searchValues.formId}`;

    try {
      const result = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await result.json();

      if (data.status === "success") {
        setFields(data.data);
      } else {
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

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

  useEffect(() => {
    if (pagination.currentPage > 1) {
      _fetchResource();
    }
  }, [pagination.currentPage]);

  useEffect(() => {
    if (searchValues.formId) {
      _fetchFields();
    }
  }, [searchValues.formId]);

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
      formId: "",
    };

    if (Validation.isEmpty(searchValues.teamId)) {
      isValid = false;
      formErrors.teamId = "Equipe invalida";
    } else {
      formErrors.teamId = "";
    }

    if (Validation.isEmpty(searchValues.formId)) {
      isValid = false;
      formErrors.formId = "Formulario Invalido";
    } else {
      formErrors.formId = "";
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

    if (!_isSearchFormValid()) return;

    const formKey = _getFormKey(searchValues.formId);

    if (searchValues.teamId !== "") {
      currentQueryString += `team_id=${searchValues.teamId}`;
    }

    if (formKey !== "") {
      currentQueryString += `&form_key=${formKey}`;
    }

    if (searchValues.createdAt !== "") {
      currentQueryString += `&like=start_timestamp,${searchValues.createdAt}`;
    }

    if (searchValues.technicianId !== "") {
      currentQueryString += `&created_by=${searchValues.technicianId}`;
    }

    if (searchValues.formName !== "") {
      currentQueryString += `&like=form_name,${searchValues.formName}`;
    }

    setQueryString(currentQueryString);
    if (searchValues.formId !== "") {
      _fetchResource(currentQueryString);
    }
  };

  const _onChangeHandler = (e) => {
    setSearchValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });

    if (e.target.name === "teamId") {
      _fetchTechnicians(e.target.value);
    }

    if (e.target.name === "field") {
      const field = fields.find((element) => {
        return element.id == e.target.value;
      });

      setSelectedField(field);
    }
    if (e.target.name === "fieldValue") {
      setSelectedValue(e.target.value);
    }
  };

  const _onChangeFormValuesHandler = (e) => {
    setFormValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const _onExportHandler = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    const formData = new FormData();
    formData.append("team_id", searchValues.teamId);
    formData.append("form_id", searchValues.formId);
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/export?&${queryString}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "POST",
          body: formData,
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
      teamId: "",
      formId: "",
    });
    setFormValidation({
      teamId: "",
      formId: "",
    });
  };

  const _onToggleModalHandler = () => {
    if (modal.isVisible) {
      setModal({ isVisible: false });
    } else {
      setModal({ isVisible: true });
    }
  };

  const _getFormKey = (formId) => {
    const selectedForm = forms.find((element) => element.id == formId);

    setSearchValues((currentValues) => {
      return { ...currentValues, formKey: selectedForm.key_name };
    });

    return selectedForm.key_name;
  };

  const _onDeleteItemHandler = async () => {
    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/${deleteItem.selectedItemId}`,
        {
          headers: {
            Accept: "application/json",
            "Content-type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "DELETE",
        }
      );

      const data = await result.json();

      if (data.status === "success") {
        setAlert({
          type: "success",
          message: data.message,
          isVisible: true,
        });

        _fetchResource();
      } else {
        setAlert({
          type: "warning",
          message: data.message,
          isVisible: true,
        });
        console.log(data);
      }
    } catch (e) {
      console.log("TESTE");

      console.log(e);
      setAlert({
        type: "danger",
        message: e.message,
        isVisible: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const _shouldDeleteHandler = (selectedItemId) => {
    setDeleteItem({
      selectedItemId: selectedItemId,
      shouldDelete: true,
    });
  };

  const _onDismissDeleteItemHandler = () => {
    setDeleteItem({
      selectedItemId: 0,
      shouldDelete: false,
    });
  };

  const [selectedField, setSelectedField] = useState("");
  const [selectedValue, setSelectedValue] = useState("");

  return (
    <React.Fragment>
      <PageHeader title={"Instancias"} showLoader={isLoading}>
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
                <FormSelect
                  label={"Formulario"}
                  id={"formId"}
                  name={"formId"}
                  value={searchValues.formId}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza o codigo de territorio"}
                  type={"search"}
                  error={searchValidation.formId}
                  options={forms}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormInput
                  type={"date"}
                  label={"Criado as:"}
                  name={"createdAt"}
                  id={"createdAt"}
                  value={searchValues.createdAt}
                  onChange={_onChangeHandler}
                  error={""}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormSelect
                  label={"Tecnico"}
                  id={"technicianId"}
                  name={"technicianId"}
                  value={searchValues.technicianId}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza o codigo de territorio"}
                  type={"search"}
                  error={""}
                  options={technicians}
                />
              </Column>
            </Row>
            <Row>
              <Column classNames={"col-md-3"}>
                <FormInput
                  type={"code"}
                  label={"Codigo"}
                  name={"formName"}
                  id={"formName"}
                  value={searchValues.formName}
                  onChange={_onChangeHandler}
                  placeholder={"Codigo AF"}
                  error={""}
                />
              </Column>
            </Row>

            {/* <Row className={"d-flex align-items-center"}>
              <Column classNames={"col-md-3"}>
                <FormSelect
                  label={"Campo"}
                  id={"field"}
                  name={"field"}
                  value={searchValues.field}
                  onChange={_onChangeHandler}
                  error={""}
                  options={fields}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <FormInput
                  label={"Valor"}
                  id={"fieldValue"}
                  name={"fieldValue"}
                  type={"text"}
                  value={searchValues.fieldValue}
                  placeholder={"Valor"}
                  error={""}
                  onChange={_onChangeHandler}
                />
              </Column>
              <Column classNames={"col-md-3"}>
                <Button
                  title={"Adicionar"}
                  type={"button"}
                  icon={"plus"}
                  onClick={() => _onAddNewSearchField()}
                  typeClass={"info mt-3"}
                />
              </Column>
            </Row>
            {searchFields.map((element, index) => {
              return (
                <Row key={index} className={""}>
                  <Column classNames={"col-md-3"}>
                    <FormInput
                      type={"text"}
                      value={element.designation}
                      disabled={true}
                      error={""}
                    />
                  </Column>
                  <Column classNames={"col-md-3"}>
                    <FormInput
                      type={"text"}
                      value={searchFieldValues[index]}
                      disabled={true}
                      error={""}
                    />
                  </Column>
                  <Column classNames={"col-md-3"}>
                    <Button
                      title={""}
                      type={"button"}
                      icon={"minus"}
                      onClick={() => _onRemoveSearchField(index)}
                      typeClass={"danger"}
                    />
                  </Column>
                </Row>
              );
            })} */}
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
              <CardHeader title={`Instancias Existentes ${pagination.total}`}>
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
                    <TableHead content={"Foto"} />
                    <TableHead content={"Codigo AF"} />
                    <TableHead content={"Inicio"} />
                    <TableHead content={"Fim"} />
                    <TableHead content={"Accoes"} />
                  </TableHeader>
                  <TableBody>
                    {pagination.currentPage > 0 &&
                      pagination.data.map((data, index) => {
                        return (
                          <TableRow key={data.id}>
                            <TableData content={index + 1} />

                            <TableData
                              content={
                                data.photo_path ? (
                                  <a
                                    href={`${
                                      process.env.REACT_APP_STORAGE_URL
                                    }${data.photo_path.replace("public", "")}`}
                                    target="_blank"
                                  >
                                    Ver Foto
                                  </a>
                                ) : (
                                  "Sem Foto"
                                )
                              }
                            />
                            <TableData content={data.form_name} />
                            <TableData content={data.start_timestamp} />
                            <TableData content={data.finish_timestamp} />
                            <TableData
                              content={
                                deleteItem.shouldDelete &&
                                data.id == deleteItem.selectedItemId ? (
                                  <React.Fragment>
                                    <Button
                                      title={""}
                                      type={"button"}
                                      icon={"check"}
                                      onClick={_onDeleteItemHandler}
                                      typeClass={"danger"}
                                    />{" "}
                                    <Button
                                      title={""}
                                      type={"button"}
                                      icon={"times"}
                                      onClick={_onDismissDeleteItemHandler}
                                      typeClass={"danger"}
                                    />
                                  </React.Fragment>
                                ) : (
                                  <React.Fragment>
                                    <ButtonLink
                                      title={""}
                                      to={`/${resource}/edit/${data.id}`}
                                      icon={"pen-to-square"}
                                      onClick={_onDismissDeleteItemHandler}
                                      typeClass={"warning"}
                                    />{" "}
                                    <ButtonLink
                                      title={""}
                                      to={`/${resource}/show/${data.id}`}
                                      icon={"eye"}
                                      onClick={_onDismissDeleteItemHandler}
                                      typeClass={"info"}
                                    />{" "}
                                    <Button
                                      title={""}
                                      type={"button"}
                                      icon={"trash"}
                                      onClick={() => {
                                        _shouldDeleteHandler(data.id);
                                      }}
                                      typeClass={"danger"}
                                    />
                                  </React.Fragment>
                                )
                              }
                            />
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

export default InstancesIndex;
