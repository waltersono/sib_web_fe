import React, { useEffect, useState } from "react";
import PageHeader from "../../components/page_header.component";
import Alert from "../../components/alert.component";
import SectionContent from "../../layouts/section_content.layout";
import Column from "../../layouts/column.component";
import Row from "../../layouts/row.component";
import CardHeader from "../../components/card/card_header.component";
import CardBody from "../../components/card/card_body.component";
import CardFooter from "../../components/card/card_footer.component";
import Card from "../../components/card/card.component";
import Table from "../../components/table/table.component";
import TableHeader from "../../components/table/table_header.component";
import TableHead from "../../components/table/table_head.component";
import TableBody from "../../components/table/table_body.component";
import TableRow from "../../components/table/table_row.component";
import TableData from "../../components/table/table_data.component";
import Button from "../../components/button/button.component";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
const resource = "payment_maps";
const PaymentMapsShow = () => {
  const [isLoading, setIsLoading] = useState(false);
  const token = useSelector((state) => state.user.token);
  const [alert, setAlert] = useState({
    type: "success",
    message: "Beneficiario removido com sucesso",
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

  const params = useParams();

  const _fetchResource = async () => {
    setIsLoading(true);

    const url = `${process.env.REACT_APP_API_URL}/${resource}/show/${params.payment_map_code}?page=${pagination.currentPage}`;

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
    if (params.payment_map_code) {
      _fetchResource();
    }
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

  const _onDeleteItemHandler = async () => {
    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/${deleteItem.selectedItemId}`,
        {
          headers: {
            Accept: "application/json",
            "Content-type": "application/json",
            headers: { Authorization: `Bearer ${token}` },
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
      <PageHeader title={`Mapa de Pagamento`} showLoader={isLoading}>
        <Button
          to={`/${resource}/export`}
          typeClass="success"
          icon="download"
          title="Exportar"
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
              <CardHeader
                title={`Mapa de Pagamento - ${params.payment_map_code}`}
              >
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
                    <TableHead content={"Provincia"} />
                    <TableHead content={"Distrito"} />
                    <TableHead content={"Bairro/Povoado"} />
                    <TableHead content={"Posto de Pagamento"} />
                    <TableHead content={"Codigo AF"} />
                    <TableHead content={"Nome do beneficiario"} />
                    <TableHead content={"Programa"} />
                    <TableHead content={"Ano"} />
                    <TableHead content={"Meses"} />
                    <TableHead content={"Provedor de Pag."} />
                    <TableHead content={"Num. Conta"} />
                    <TableHead content={"Valor"} />
                    <TableHead content={"Estado"} />
                    <TableHead content={"Obs"} />
                    <TableHead content={"Recibo"} />
                  </TableHeader>
                  <TableBody>
                    {pagination.data.map((data, index) => {
                      return (
                        <TableRow key={data.id}>
                          <TableData content={index + 1} />
                          <TableData content={data.province} />
                          <TableData content={data.district} />
                          <TableData content={data.village} />
                          <TableData content={data.payment_point} />
                          <TableData content={data.id_number} />
                          <TableData content={data.beneficiary_name} />
                          <TableData content={data.social_program} />
                          <TableData content={data.year} />
                          <TableData content={data.month} />
                          <TableData content={data.payment_provider} />
                          <TableData content={data.account_number} />
                          <TableData content={`${data.amount} MT`} />
                          <TableData content={data.payment_state} />
                          <TableData content={data.observations} />
                          <TableData content={data.receipt} />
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

export default PaymentMapsShow;
