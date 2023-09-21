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
import { useSelector } from "react-redux";

const resource = "users";

const UsersIndex = () => {
  const token = useSelector((state) => state.user.token);

  const [isLoading, setIsLoading] = useState(false);

  const [alert, setAlert] = useState({
    type: "success",
    message: "Usuario removido com sucesso",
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

  const _fetchResource = async () => {
    setIsLoading(true);

    const url = `${process.env.REACT_APP_API_URL}/${resource}?page=${
      pagination.currentPage
    }${
      filter.shouldFilter ? "&like=" + filter.field + "," + filter.value : ""
    }`;

    try {
      const result = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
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

  const _onSearchHandler = (e) => {
    const value = e.target.value;

    if (value !== null && value.length > 3) {
      setFilter((currentValues) => {
        return {
          ...currentValues,
          field: "first_name",
          value: value,
          shouldFilter: true,
        };
      });
      setPagination((currentValues) => {
        return { ...currentValues, currentPage: 1 };
      });
    } else {
      setFilter({ shouldFilter: false, field: "", value: "" });
    }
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

  return (
    <React.Fragment>
      <PageHeader title={"Usuarios"} showLoader={isLoading}>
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
          <Column classNames={"col-md-12"}>
            <Card type={"light"}>
              <CardHeader title={"Usuarios Registados"}>
                <div
                  className="input-group input-group-sm"
                  style={{ maxWidth: "550px" }}
                >
                  <input
                    type="text"
                    name="table_search"
                    className="form-control float-right"
                    placeholder="Search"
                    onChange={_onSearchHandler}
                  />
                </div>
              </CardHeader>

              <CardBody classNames={"table-responsive p-0"}>
                <Table classNames={"table-hover text-nowrap"}>
                  <TableHeader>
                    <TableHead content={"#"} />
                    <TableHead content={"Nome"} />
                    <TableHead content={"Apelido"} />
                    <TableHead content={"Email"} />
                    <TableHead content={"Perfil"} />
                    <TableHead content={"Origem"} />
                    <TableHead content={"Accoes"} />
                  </TableHeader>
                  <TableBody>
                    {pagination.data.map((data, index) => {
                      return (
                        <TableRow key={data.id}>
                          <TableData content={index + 1} />
                          <TableData content={data.first_name} />
                          <TableData content={data.last_name} />
                          <TableData content={data.email} />
                          <TableData content={data.profile.designation} />
                          <TableData content={data.origin.designation} />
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

export default UsersIndex;
