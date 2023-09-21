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
import ButtonLink from "../../components/button/button_link.component";
import Button from "../../components/button/button.component";
import FormInput from "../../components/form/form_input.component";
import useFetch from "../../hooks/use_fetch.hook";
import FormSelect from "../../components/form/form_select.component";
import Validation from "../../utils/validation.util";
import Form from "../../components/form/form.component";
import FormFile from "../../components/form/form_file.component";
import FILE_TYPES_DATA from "../../data/file_types.data";
import { useSelector } from "react-redux";

const resource = "payment_maps";

const PaymentMapsIndex = () => {
  const token = useSelector((state) => state.user.token);
  const [isLoading, setIsLoading] = useState(false);
  const [queryString, setQueryString] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);

  const [formValues, setFormValues] = useState({
    paymentMapCode: "",
    fileType: "",
    file: { file: null, value: "", url: "", filename: "" },
  });

  const [formValidation, setFormValidation] = useState({
    paymentMapCode: "",
    fileType: "",
    file: { file: null, value: "", url: "", filename: "" },
  });

  const [searchValues, setSearchValues] = useState({
    paymentMapCode: "",
    transactionCode: "",
    delegation: "",
    province: "",
    district: "",
    village: "",
    idNumber: "",
    beneficiaryName: "",
    paymentPoint: "",
    socialProgram: "",
    paymentState: "",
    teamId: "",
  });

  const [searchValidation, setSearchValidation] = useState({
    teamId: "",
  });

  const [alert, setAlert] = useState({
    type: "success",
    message: "Mapa de Pagamento removido com sucesso",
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

    const url = `${process.env.REACT_APP_API_URL}/${resource}?page=${pagination.currentPage}&${queryString}&group_by=payment_map_code`;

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

  const _onSelectFileHandler = (e) => {
    let filename = e.target.files[0].name ?? "";

    if (e.target.files.length > 1) {
      filename = `${e.target.files.length} ficheiros`;
    }
    setFormValues((currentValues) => {
      return {
        ...currentValues,
        file: {
          file: e.target.files[0],
          value: e.target.value,
          filename: filename,
        },
      };
    });

    setSelectedFiles([...selectedFiles, ...e.target.files]);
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
      paymentMapCode: "",
      file: "",
    };

    if (Validation.isEmpty(formValues.paymentMapCode)) {
      isValid = false;
      formErrors.paymentMapCode = "Codigo do Mapa invalido";
    } else {
      formErrors.paymentMapCode = "";
    }

    if (Validation.isEmpty(formValues.file)) {
      isValid = false;
      formErrors.file = "Ficheiro invalido";
    } else {
      formErrors.file = "";
    }
    setFormValidation(formErrors);
    return isValid;
  };

  const _onSearchHandler = () => {
    let currentQueryString = "";
    let index = 0;

    if (searchValues.teamId !== "") {
      currentQueryString += `&team_id=${searchValues.teamId}`;
    }
    if (searchValues.paymentMapCode !== "") {
      currentQueryString += `&like[${index}]=payment_map_code,${searchValues.paymentMapCode}`;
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
    if (searchValues.transactionCode !== "") {
      currentQueryString += `&like[${index}]=transaction_code,${searchValues.transactionCode}`;
      index++;
    }
    if (searchValues.delegation !== "") {
      currentQueryString += `&like[${index}]=delegation,${searchValues.delegation}`;
      index++;
    }
    if (searchValues.village !== "") {
      currentQueryString += `&like[${index}]=village,${searchValues.village}`;
      index++;
    }
    if (searchValues.idNumber !== "") {
      currentQueryString += `&like[${index}]=id_number,${searchValues.idNumber}`;
      index++;
    }

    if (searchValues.beneficiaryName !== "") {
      currentQueryString += `&like[${index}]=beneficiary_name,${searchValues.beneficiaryName}`;
      index++;
    }

    if (searchValues.paymentPoint !== "") {
      currentQueryString += `&like[${index}]=payment_point,${searchValues.paymentPoint}`;
      index++;
    }

    if (searchValues.socialProgram !== "") {
      currentQueryString += `&like[${index}]=social_program,${searchValues.socialProgram}`;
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

  const _onClearHandler = () => {
    setFormValues({
      paymentMapCode: "",
      province: "",
      district: "",
      transactionCode: "",
      delegation: "",
      village: "",
      idNumber: "",
      beneficiaryName: "",
      paymentPoint: "",
      teamId: "",
      socialProgram: "",
      paymentState: "",
    });
    setFormValidation({
      teamId: "",
    });
  };

  const _onToggleModalHandler = (paymentMapCode) => {
    setFormValues((currentValues) => {
      return { ...currentValues, paymentMapCode: paymentMapCode };
    });
    if (modal.isVisible) {
      setModal({ isVisible: false });
    } else {
      setModal({ isVisible: true });
    }
  };

  const _onReconcileMapHandler = async () => {
    setIsLoading(true);

    const formData = new FormData();
    formData.append("payment_map_code", formValues.paymentMapCode);
    formData.append("file_type", formValues.fileType);

    selectedFiles.forEach((file, index) => {
      formData.append(`files[${index}]`, file);
    });

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/reconcile`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "POST",
          body: formData,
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
      setAlert({
        type: "danger",
        message: e.message,
        isVisible: true,
      });
    } finally {
      setIsLoading(false);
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
      <PageHeader
        title={"Visualizar Mapas de Pagamento"}
        showLoader={isLoading}
      >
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
        onSubmit={_onReconcileMapHandler}
        formValues={formValues}
        formValidation={formValidation}
        onChangeHandler={_onChangeFormValuesHandler}
        onSelectFileHandler={_onSelectFileHandler}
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
              <Column classNames={"col-md-9"}>
                <FormInput
                  label={"Codigo Mapa Pagamento"}
                  id={"paymentMapCode"}
                  name={"paymentMapCode"}
                  value={searchValues.paymentMapCode}
                  onChange={_onChangeHandler}
                  placeholder={"Introduza o codigo do mapa de pagamento"}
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
                title={`Mapas de Pagamento importados ${pagination.total}`}
              ></CardHeader>

              <CardBody classNames={"table-responsive p-0"}>
                <Table classNames={"table-hover text-nowrap"}>
                  <TableHeader>
                    <TableHead content={"#"} />
                    <TableHead content={"Codigo do Mapa"} />
                    <TableHead content={"Total"} />
                    <TableHead content={"Accoes"} />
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
                          <TableData content={data.payment_map_code} />
                          <TableData content={data.total} />
                          <TableData
                            content={
                              deleteItem.shouldDelete &&
                              data.payment_map_code ==
                                deleteItem.selectedItemId ? (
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
                                    type={"button"}
                                    title={""}
                                    icon={"refresh"}
                                    typeClass={"success"}
                                    onClick={() =>
                                      _onToggleModalHandler(
                                        data.payment_map_code
                                      )
                                    }
                                  />{" "}
                                  <ButtonLink
                                    title={""}
                                    to={`/${resource}/show/${data.payment_map_code}`}
                                    icon={"eye"}
                                    onClick={_onDismissDeleteItemHandler}
                                    typeClass={"info"}
                                  />{" "}
                                  <Button
                                    title={""}
                                    type={"button"}
                                    icon={"trash"}
                                    onClick={() => {
                                      _shouldDeleteHandler(
                                        data.payment_map_code
                                      );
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
  onSelectFileHandler,
  onChangeHandler,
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
            <h4 className="modal-title">Reconciliar Mapa de Pagamento</h4>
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
              <FormInput
                label={"Codigo do Mapa"}
                id={"payment_map_code"}
                name={"payment_map_code"}
                value={formValues.paymentMapCode}
                error={formValidation.paymentMapCode}
                disabled={true}
              />

              <FormSelect
                label={"Tipo de Ficheiro"}
                id={"fileType"}
                name={"fileType"}
                value={formValues.fileType}
                onChange={onChangeHandler}
                options={FILE_TYPES_DATA}
                error={formValidation.fileType}
              />

              <FormFile
                label={"Ficheiro"}
                name={"file[]"}
                id={"file"}
                value={formValues.file.value}
                url={formValues.file.url}
                onChange={onSelectFileHandler}
                error={formValidation.file}
                accept=""
                filename={formValues.file.filename}
                multiple={true}
              />
            </Form>
          </div>
          <div className="modal-footer justify-content-between">
            <button
              type="button"
              className="btn btn-sm bg-default"
              data-dismiss="modal"
              onClick={onDismiss}
            >
              Sair
            </button>
            <button
              type="button"
              className="btn btn-sm bg-success"
              onClick={onSubmit}
            >
              Reconciliar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMapsIndex;
