import React, { useEffect, useState } from "react";
import PageHeader from "../../components/page_header.component";
import { Link } from "react-router-dom";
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
import FormInput from "../../components/form/form_input.component";
import Validation from "../../utils/validation.util";
import { useSelector } from "react-redux";
const resource = "payment_maps";
const PaymentAuditPage = () => {
  const token = useSelector((state) => state.user.token);
  const [isLoading, setIsLoading] = useState(false);

  const [formValues, setFormValues] = useState({
    idNumber: "",
    file: { file: null, value: "", url: "", filename: "" },
  });
  const [formValidation, setFormValidation] = useState({
    idNumber: "",
    file: { file: null, value: "", url: "", filename: "" },
  });
  const [searchValues, setSearchValues] = useState({
    idNumber: "",
  });

  const [searchValidation, setSearchValidation] = useState({
    idNumber: "",
  });

  const [alert, setAlert] = useState({
    type: "success",
    message: "Mapa de Pagamento removido com sucesso",
    isVisible: false,
  });

  const [pagination, setPagination] = useState({
    currentPage: 1,
    lastPage: 1,
    data: [],
    total: 0,
  });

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
      idNumber: "",
    };

    if (Validation.isEmpty(searchValues.idNumber)) {
      isValid = false;
      formErrors.idNumber = "Equipe invalida";
    } else {
      formErrors.idNumber = "";
    }
    setSearchValidation(formErrors);
    return isValid;
  };

  const _onChangeHandler = (e) => {
    setSearchValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const _onClearHandler = () => {
    setFormValues({
      idNumber: "",
    });
    setFormValidation({
      idNumber: "",
    });
  };

  const _onSearchHandler = async () => {
    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/audit/${searchValues.idNumber}`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "GET",
        }
      );

      const data = await result.json();

      if (data.status === "success") {
        setPagination({
          currentPage: data.data.current_page,
          lastPage: data.data.last_page,
          data: data.data.data,
          total: data.data.total,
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

  return (
    <React.Fragment>
      <PageHeader
        title={"Auditar Pagamento"}
        showLoader={isLoading}
      ></PageHeader>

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
              <Column classNames={"col-md-12"}>
                <FormInput
                  label={"Codigo do AF"}
                  id={"idNumber"}
                  name={"idNumber"}
                  value={searchValues.idNumber}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza o codigo do agregado familiar"}
                  type={"search"}
                  error={searchValidation.idNumber}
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
                title={`Pagamentos realizados ${pagination.total}`}
              ></CardHeader>

              <CardBody classNames={"table-responsive p-0"}>
                <Table classNames={"table-hover text-nowrap"}>
                  <TableHeader>
                    <TableHead content={"#"} />
                    <TableHead content={"Foto"} />
                    <TableHead content={"Codigo AF"} />
                    <TableHead content={"Nome"} />
                    <TableHead content={"Quantia"} />
                    <TableHead content={"Estado"} />
                    <TableHead content={"Data"} />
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
                        <TableRow key={index}>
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
                          <TableData content={data.id_number} />
                          <TableData content={data.beneficiary_name} />
                          <TableData content={data.amount} />
                          <TableData content={data.payment_state} />
                          <TableData content={data.updated_at} />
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

export default PaymentAuditPage;
