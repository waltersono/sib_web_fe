import React, { useEffect, useState } from "react";
import PageHeader from "../../../components/page_header.component";
import Validation from "../../../utils/validation.util";
import Alert from "../../../components/alert.component";
import { useParams } from "react-router-dom";
import FormInput from "../../../components/form/form_input.component";
import FormSelect from "../../../components/form/form_select.component";
import Form from "../../../components/form/form.component";
import Button from "../../../components/button/button.component";
import CardHeader from "../../../components/card/card_header.component";
import CardBody from "../../../components/card/card_body.component";
import CardFooter from "../../../components/card/card_footer.component";
import Card from "../../../components/card/card.component";
import Row from "../../../layouts/row.component";
import Column from "../../../layouts/column.component";
import SectionContent from "../../../layouts/section_content.layout";
import { useSelector } from "react-redux";
const resource = "projects";
const ProjectsEdit = () => {
  const token = useSelector((state) => state.user.token);
  const [isLoading, setIsLoading] = useState(false);
  const [alert, setAlert] = useState({
    type: "success",
    message: "Projecto actualizado com sucesso",
    isVisible: false,
  });

  const [formValues, setFormValues] = useState({
    designation: "",
    description: "",
  });

  const [formValidation, setFormValidation] = useState({
    designation: "",
    description: "",
  });

  const params = useParams();

  const fetchResource = async () => {
    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/${params.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await result.json();

      if (data.status === "success") {
        setFormValues({
          designation: data.data.designation,
          description: data.data.description,
        });
      } else {
        console.log(data);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchResource();
  }, []);

  const _onChangeHandler = (e) => {
    setFormValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const _onClearHandler = () => {
    setFormValues({
      designation: "",
      description: "",
    });
    setFormValidation({
      designation: "",
      description: "",
    });
  };

  const _isFormValid = () => {
    let isValid = true;
    const formErrors = {
      designation: "",
      description: "",
    };

    if (Validation.isEmpty(formValues.designation)) {
      isValid = false;
      formErrors.designation = "Designacao invalido";
    } else {
      formErrors.designation = "";
    }

    if (Validation.isEmpty(formValues.description)) {
      isValid = false;
      formErrors.description = "Descricao invalido";
    } else {
      formErrors.description = "";
    }

    setFormValidation(formErrors);
    return isValid;
  };

  const _onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!_isFormValid()) return;

    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/${resource}/${params.id}`,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          method: "PATCH",
          body: JSON.stringify({
            designation: formValues.designation,
            description: formValues.description,
          }),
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
      console.log(e.message);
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
      <PageHeader title={"Actualizar Projecto"} showLoader={isLoading} />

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
                    <Column classNames="col-md-3">
                      <FormInput
                        label={"Designacao"}
                        type={"text"}
                        name={"designation"}
                        id={"designation"}
                        value={formValues.designation}
                        onChange={_onChangeHandler}
                        placeholder={"Introduza a designacao do projecto"}
                        error={formValidation.designation}
                      />
                    </Column>
                    <Column classNames="col-md-9">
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
                </CardBody>
                <CardFooter>
                  <Button
                    type={"submit"}
                    typeClass={"success"}
                    icon={"save"}
                    title={"Gravar"}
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
      </SectionContent>
    </React.Fragment>
  );
};

export default ProjectsEdit;
