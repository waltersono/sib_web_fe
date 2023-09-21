import React, { useState } from "react";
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
import Button from "../../../components/button/button.component";
import useFetch from "../../../hooks/use_fetch.hook";
import FormSelect from "../../../components/form/form_select.component";
import Validation from "../../../utils/validation.util";
import { useSelector } from "react-redux";

const resource = "duplicates";

const DuplicateIndex = () => {
  const token = useSelector((state) => state.user.token);

  const [isLoading, setIsLoading] = useState(false);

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

  const [searchValues, setSearchValues] = useState({
    teamId: "",
    formId: "",
  });

  const [searchValidation, setSearchValidation] = useState({
    teamId: "",
    formId: "",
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

  const [alert, setAlert] = useState({
    type: "",
    message: "",
    isVisible: false,
  });

  const _isFormValid = () => {
    let isValid = true;
    const formErrors = {
      teamId: "",
      formId: "",
    };

    if (Validation.isEmpty(searchValues.teamId)) {
      isValid = false;
      formErrors.teamId = "Campo invalido";
    } else {
      formErrors.teamId = "";
    }

    if (Validation.isEmpty(searchValues.formId)) {
      isValid = false;
      formErrors.formId = "Valor invalido";
    } else {
      formErrors.formId = "";
    }
    setSearchValidation(formErrors);
    return isValid;
  };

  const _onChangeHandler = (e) => {
    setSearchValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const _onDeleteItemHandler = async () => {
    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/instances/${deleteItem.selectedItemId}`,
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
  const _onSearchHandler = async () => {
    setIsLoading(true);

    const queryString = `page=${pagination.currentPage}&form_id=${searchValues.formId}&team_id=${searchValues.teamId};`;

    const url = `${process.env.REACT_APP_API_URL}/${resource}/search?${queryString}`;

    try {
      const result = await fetch(url);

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

  const _onCorrectHandler = async () => {
    if (!_isFormValid()) return;

    setIsLoading(true);

    const instancesCode = pagination.data.map((obj) => obj.form_name);

    const formData = new FormData();
    formData.append("codes", JSON.stringify(instancesCode));
    formData.append("team_id", searchValues.teamId);
    formData.append("form_id", searchValues.formId);

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/correct`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.status === "success") {
        setAlert({
          type: "success",
          message: data.message,
          isVisible: true,
        });
      } else {
        setAlert({
          type: "warning",
          message: data.message,
          isVisible: true,
        });
      }
    } catch (e) {
      setAlert({
        type: "danger",
        message: e.message,
        isVisible: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const _onDismissDeleteItemHandler = () => {
    setDeleteItem({
      selectedItemId: 0,
      shouldDelete: false,
    });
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

  return (
    <React.Fragment>
      <PageHeader title={"Corrigir duplicados"} showLoader={isLoading} />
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
              <Column classNames={"col-md-6"}>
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
              <Column classNames={"col-md-6"}>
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
                  onClick={() => {}}
                />
              </Column>
            </Row>
          </CardBody>
        </Card>
        <Row>
          <Column classNames={"col-md-12"}>
            <Card type={"light"}>
              <CardHeader title={`Instancias Duplicadas ${pagination.total}`}>
                <Button
                  type={"button"}
                  title={"Export"}
                  icon={"download"}
                  typeClass={"success"}
                  onClick={() => {}}
                />{" "}
                <Button
                  type={"button"}
                  title={"Corrigir"}
                  icon={"broom"}
                  typeClass={"info"}
                  onClick={() => _onCorrectHandler()}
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
                    <TableHead content={"Codigo"} />
                    <TableHead content={"Bairro/Povoado"} />
                    <TableHead content={"Ocorrencias"} />
                  </TableHeader>
                  <TableBody>
                    {pagination.currentPage > 0 &&
                      pagination.data.map((data, index) => {
                        console.log(data);
                        return (
                          <TableRow key={data.form_name}>
                            <TableData content={index + 1} />
                            <TableData content={data.form_name} />
                            <TableData content={data.village} />
                            <TableData content={`${data.occurrences} vezes`} />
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
                                  <React.Fragment></React.Fragment>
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

export default DuplicateIndex;
