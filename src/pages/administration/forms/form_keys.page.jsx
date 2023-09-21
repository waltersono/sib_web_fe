import React, { useEffect, useState } from "react";
import PageHeader from "../../../components/page_header.component";
import { useParams } from "react-router-dom";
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
import useFetch from "../../../hooks/use_fetch.hook";
import Validation from "../../../utils/validation.util";
import FormInput from "../../../components/form/form_input.component";
import FormSelect from "../../../components/form/form_select.component";
import Form from "../../../components/form/form.component";
import VISIBILITY_OPTIONS_DATA from "../../../data/visibility_options.data";
import { useSelector } from "react-redux";

const resource = "fields";
const FormKeys = () => {
  const token = useSelector((state) => state.user.token);
  const [isLoading, setIsLoading] = useState(false);

  const [alert, setAlert] = useState({
    type: "",
    message: "",
    isVisible: false,
  });

  const [formValues, setFormValues] = useState({
    designation: "",
    description: "",
    keyName: "",
    formId: "",
    id: "",
    position: 100,
    visibility: 0,
  });

  const [formValidation, setFormValidation] = useState({
    designation: "",
    description: "",
    keyName: "",
    formId: "",
    position: "",
    visibility: "",
  });

  const _onClearHandler = () => {
    setFormValues({
      designation: "",
      description: "",
      keyName: "",
      formId: "",
      visibility: 0,
      position: 100,
      id: "",
    });
    setFormValidation({
      designation: "",
      description: "",
      keyName: "",
      visibility: "",
      position: "",
    });
  };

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

  const params = useParams();

  const options = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const [isLoadingForm, form] = useFetch(
    `${process.env.REACT_APP_API_URL}/forms/${params.id}`,
    options
  );

  const _onChangeHandler = (e) => {
    setFormValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const _fetchResource = async () => {
    setIsLoading(true);

    const url = `${process.env.REACT_APP_API_URL}/${resource}?sort=position,desc&form_id=${params.id}&page=${pagination.currentPage}`;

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
    _fetchResource();
  }, [pagination.currentPage, filter.shouldFilter]);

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

  const _isFormValid = () => {
    let isValid = true;
    const formErrors = {
      designation: "",
      keyName: "",
      position: "",
      visibility: "",
    };

    if (Validation.isEmpty(formValues.designation)) {
      isValid = false;
      formErrors.designation = "Formulario invalido";
    } else {
      formErrors.designation = "";
    }

    if (Validation.isEmpty(formValues.keyName)) {
      isValid = false;
      formErrors.keyName = "Nome da chave invalida";
    } else {
      formErrors.keyName = "";
    }

    if (Validation.isEmpty(formValues.position)) {
      isValid = false;
      formErrors.position = "Posicao invalida";
    } else {
      formErrors.position = "";
    }

    if (Validation.isEmpty(formValues.visibility)) {
      isValid = false;
      formErrors.visibility = "Visibilidade invalida";
    } else {
      formErrors.visibility = "";
    }

    setFormValidation(formErrors);
    return isValid;
  };

  const _onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!_isFormValid()) return;

    setIsLoading(true);

    let isEditing = false;

    if (formValues.id !== "") {
      isEditing = true;
    }

    let url = `${process.env.REACT_APP_API_URL}/${resource}${
      isEditing ? `/${formValues.id}` : ""
    }`;

    try {
      const result = await fetch(url, {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          designation: formValues.designation,
          description: formValues.description,
          key_name: formValues.keyName,
          position: formValues.position,
          visibility: formValues.visibility,
          form_id: params.id,
        }),
      });

      const data = await result.json();

      if (data.status === "success") {
        _fetchResource();

        _onClearHandler();
      } else {
        setAlert({
          type: "warning",
          message: data.message,
          isVisible: true,
        });
        console.log(data);
      }
    } catch (e) {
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

  const _onEditItemHandler = (data) => {
    console.log(data);
    setFormValues({
      designation: data.designation,
      keyName: data.key_name,
      description: data.description,
      formId: data.formId,
      position: data.position,
      visibility: data.visibility,
      id: data.id,
    });
  };

  return (
    <React.Fragment>
      <PageHeader
        title={`Chaves do Formulario - ${form.designation}`}
        showLoader={isLoading}
      >
        <ButtonLink
          to={`/${resource}/create`}
          typeClass="success"
          icon="plus"
          title="Adicionar"
        />{" "}
      </PageHeader>

      <SectionContent>
        <Row>
          <Column classNames={"col-md-12"}>
            {alert.isVisible && (
              <Alert type={alert.type} message={alert.message} />
            )}
          </Column>
        </Row>
        <Row>
          <Column classNames="col-md-12">
            <Form onSubmit={_onSubmitHandler}>
              <Card type={"light"}>
                <CardHeader title={"Formulario"} />
                <CardBody>
                  <Row>
                    <Column classNames="col-md-4">
                      <FormInput
                        label={"Designacao"}
                        type={"text"}
                        name={"designation"}
                        id={"designation"}
                        value={formValues.designation}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza a designacao do campo"}
                        error={formValidation.designation}
                      />
                    </Column>
                    <Column classNames="col-md-4">
                      <FormInput
                        label={"Chave"}
                        type={"text"}
                        name={"keyName"}
                        id={"keyName"}
                        value={formValues.keyName}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza o nome da variavel"}
                        error={formValidation.keyName}
                      />
                    </Column>
                    <Column classNames="col-md-4">
                      <FormInput
                        label={"Descricao"}
                        type={"text"}
                        name={"description"}
                        id={"description"}
                        value={formValues.description}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza a descricao"}
                        error={formValidation.description}
                      />
                    </Column>
                  </Row>
                  <Row>
                    <Column classNames="col-md-4">
                      <FormInput
                        label={"Posicao"}
                        type={"number"}
                        name={"position"}
                        id={"position"}
                        value={formValues.position}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza a designacao do campo"}
                        error={formValidation.position}
                      />
                    </Column>
                    <Column classNames="col-md-4">
                      <FormSelect
                        label={"Visibilidade"}
                        name={"visibility"}
                        id={"visibility"}
                        value={formValues.visibility}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza a designacao do campo"}
                        error={formValidation.visibility}
                        options={VISIBILITY_OPTIONS_DATA}
                      />
                    </Column>
                  </Row>
                </CardBody>
                <CardFooter>
                  <Button
                    type={"submit"}
                    typeClass={"info"}
                    icon={"plus"}
                    title={"Adicionar"}
                  />{" "}
                  <Button
                    type={"button"}
                    typeClass={"light"}
                    icon={"arrows-rotate"}
                    title={"Limpar"}
                    onClick={_onClearHandler}
                  />
                </CardFooter>
              </Card>
            </Form>
          </Column>
        </Row>
        <Row>
          <Column classNames={"col-md-12"}>
            <Card type={"light"}>
              <CardHeader title={"Chaves Registadas"}></CardHeader>

              <CardBody classNames={"table-responsive p-0"}>
                <Table classNames={"table-hover text-nowrap"}>
                  <TableHeader>
                    <TableHead content={"#"} />
                    <TableHead content={"Designacao"} />
                    <TableHead content={"Chave"} />
                    <TableHead content={"Posicao"} />
                    <TableHead content={"Visibilidade"} />
                    <TableHead content={"Accoes"} />
                  </TableHeader>
                  <TableBody>
                    {pagination.data.map((data, index) => {
                      return (
                        <TableRow key={data.id}>
                          <TableData content={index + 1} />
                          <TableData content={data.designation} />
                          <TableData content={data.key_name} />
                          <TableData content={data.position} />
                          <TableData content={data.visibility} />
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
                                  <Button
                                    title={""}
                                    icon={"pen-to-square"}
                                    typeClass={"warning"}
                                    onClick={() => _onEditItemHandler(data)}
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

export default FormKeys;
