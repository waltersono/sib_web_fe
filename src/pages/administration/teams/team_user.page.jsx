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
import FormSelect from "../../../components/form/form_select.component";
import useFetch from "../../../hooks/use_fetch.hook";
import Button from "../../../components/button/button.component";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
const resource = "team_users";
const TeamUsers = () => {
  const token = useSelector((state) => state.user.token);
  const [isLoading, setIsLoading] = useState(false);
  const [roleCode, setRoleCode] = useState("");
  const [teamUsers, setTeamUsers] = useState([]);
  const [usersId, setUsersId] = useState([]);
  const [roles, setRoles] = useState([]);
  const [alert, setAlert] = useState({
    type: "",
    message: "",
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
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const [isLoadingRoles, lkRoles] = useFetch(
    `${process.env.REACT_APP_API_URL}/lk_roles`,
    options
  );

  const params = useParams();

  const _fetchUsers = async () => {
    setIsLoading(true);

    const url = `${process.env.REACT_APP_API_URL}/users?sort=origin_id&page=${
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
        setAlert({
          type: "warning",
          message: data.message,
          isVisible: true,
        });
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  const _fetchResource = async () => {
    setIsLoading(true);

    const url = `${process.env.REACT_APP_API_URL}/${resource}/${params.id}`;

    try {
      const result = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await result.json();

      if (data.status === "success") {
        setTeamUsers(data.data);
      } else {
        setAlert({
          type: "warning",
          message: data.message,
          isVisible: true,
        });
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    _fetchUsers();
  }, [pagination.currentPage, filter.shouldFilter]);

  useEffect(() => {
    _fetchResource();
  }, []);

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

  const _onSubmitHandler = async (e) => {
    setIsLoading(true);

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}`,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "POST",
          body: JSON.stringify({
            team_id: params.id,
            users: _retrieveIds(),
            roles: _retrieveRoleCode(),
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
      } else {
        setAlert({
          type: "warning",
          message: data.message,
          isVisible: true,
        });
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

  const _onChangeRoleHandler = (e, data) => {
    const updatedTeamUsers = Array.from(teamUsers);

    const index = updatedTeamUsers.findIndex(
      (element) => element.user.id === data.user.id
    );

    const updatedUser = updatedTeamUsers[index];

    updatedUser.role.code = e.target.value;

    updatedTeamUsers[index] = updatedUser;

    setTeamUsers(updatedTeamUsers);
  };

  const _onAddUserHandler = (newUser) => {
    const exists = teamUsers.some((element) => element.user.id === newUser.id);

    const user = {
      id: newUser.id,
      first_name: newUser.first_name,
      last_name: newUser.last_name,
    };

    const role = {
      code: "01",
    };

    newUser.user = user;
    newUser.role = role;

    if (!exists) {
      setTeamUsers((currentValues) => {
        return [...currentValues, newUser];
      });
    }
  };

  const _onRemoveUserHandler = (selectedUserId) => {
    const updatedTeamUsers = teamUsers.filter(
      (element) => element.user.id != selectedUserId
    );

    setTeamUsers(updatedTeamUsers);
  };

  const _retrieveIds = () => {
    return teamUsers.map(({ user }) => user.id);
  };

  const _retrieveRoleCode = () => {
    return teamUsers.map(({ role }) => role.code);
  };

  return (
    <React.Fragment>
      <PageHeader title={"Alocar Usuarios a Equipe"} showLoader={isLoading}>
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
                    <TableHead content={"Origem"} />
                    <TableHead content={"Perfil"} />
                    <TableHead content={"Accoes"} />
                  </TableHeader>
                  <TableBody>
                    {pagination.data.map((data, index) => {
                      return (
                        <TableRow key={data.id}>
                          <TableData content={index + 1} />
                          <TableData
                            content={`${data.first_name} ${data.last_name}`}
                          />
                          <TableData content={data.origin.designation} />
                          <TableData content={data.profile.designation} />

                          <TableData
                            content={
                              <Button
                                title={""}
                                type={"button"}
                                icon={"plus"}
                                onClick={() => {
                                  _onAddUserHandler(data);
                                }}
                                typeClass={"info"}
                              />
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

        <br />

        <Row>
          <Column classNames={"col-md-12"}>
            <Card type={"light"}>
              <CardHeader title={"Usuarios Adicionados"}>
                <div
                  className="input-group input-group-sm"
                  style={{ maxWidth: "550px" }}
                >
                  <Button
                    type={"button"}
                    icon={"save"}
                    title={"Salvar"}
                    typeClass={"success"}
                    onClick={_onSubmitHandler}
                  />
                </div>
              </CardHeader>
              <CardBody classNames={"table-responsive p-0"}>
                <Table classNames={"table-hover text-nowrap"}>
                  <TableHeader>
                    <TableHead content={"#"} />
                    <TableHead content={"Nome"} />
                    <TableHead content={"Accoes"} />
                  </TableHeader>
                  <TableBody>
                    {teamUsers.map((data, index) => {
                      return (
                        <TableRow key={data.user.id}>
                          <TableData content={index + 1} />
                          <TableData
                            content={`${data.user.first_name} ${data.user.last_name}`}
                          />
                          <TableData
                            content={
                              <FormSelect
                                name={"roleCode"}
                                id={"roleCode"}
                                value={data.role.code}
                                onChange={(e) => _onChangeRoleHandler(e, data)}
                                error={""}
                                options={lkRoles}
                              />
                            }
                          />
                          <TableData
                            content={
                              <Button
                                title={""}
                                type={"button"}
                                icon={"minus"}
                                onClick={() => {
                                  _onRemoveUserHandler(data.user.id);
                                }}
                                typeClass={"danger"}
                              />
                            }
                          />
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardBody>
              <CardFooter></CardFooter>
            </Card>
          </Column>
        </Row>
      </SectionContent>
    </React.Fragment>
  );
};

export default TeamUsers;
