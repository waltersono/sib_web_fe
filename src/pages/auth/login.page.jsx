import React, { useState } from "react";
import Validation from "../../utils/validation.util";
import { useDispatch } from "react-redux";
import { authenticate } from "../../redux/slices/user_slice";
import { useNavigate } from "react-router-dom";
import Alert from "../../components/alert.component";

const LoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);

  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });

  const [formValidation, setFormValidation] = useState({
    email: "",
    password: "",
  });

  const [alert, setAlert] = useState({
    type: "success",
    message: "",
    isVisible: false,
  });

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const _onChangeHandler = (e) => {
    setFormValues((currentValues) => {
      return { ...currentValues, [e.target.name]: e.target.value };
    });
  };

  const _onClearHandler = () => {
    setFormValues({
      email: "",
      password: "",
    });
    setFormValidation({
      email: "",
      password: "",
    });
  };

  const _isFormValid = () => {
    let isValid = true;

    const formErrors = {
      email: "",
      password: "",
    };

    if (Validation.isEmpty(formValues.email)) {
      isValid = false;
      formValidation.email = "Email invalido";
    } else {
      formValidation.email = "";
    }

    if (Validation.isEmpty(formValues.password)) {
      isValid = false;
      formValidation.password = "Password invalido";
    } else {
      formValidation.password = "";
    }

    setFormValidation(formErrors);
    return isValid;
  };

  const _onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!_isFormValid()) return;

    const formData = new FormData();

    formData.append("email", formValues.email);
    formData.append("password", formValues.password);

    setIsLoading(true);

    try {
      const result = await fetch(
        `${process.env.REACT_APP_API_URL}/auth/login`,
        {
          headers: {
            Accept: "application/json",
          },
          method: "POST",
          body: formData,
        }
      );

      const data = await result.json();

      if (data.status === "success") {
        const token = data.access_token;

        const user = data.user;

        dispatch(authenticate({ token, user }));

        navigate("/", -1);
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

  return (
    <React.Fragment>
      {alert.isVisible && <Alert type={alert.type} message={alert.message} />}
      <div className="card card-outline card-primary">
        <div className="card-header text-center">
          <a href="#" className="h1">
            <b>SIB</b> WEB
          </a>
        </div>
        <div className="card-body">
          <p className="login-box-msg"></p>
          <form>
            <div className="input-group mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                name="email"
                onChange={_onChangeHandler}
                value={formValues.email}
              />
              <div className="input-group-append">
                <div className="input-group-text">
                  <span className="fas fa-envelope"></span>
                </div>
              </div>
            </div>
            <div className="input-group mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                name="password"
                onChange={_onChangeHandler}
                value={formValues.password}
              />
              <div className="input-group-append">
                <div className="input-group-text">
                  <span className="fas fa-lock"></span>
                </div>
              </div>
            </div>

            <div className="social-auth-links text-center mt-2 mb-3">
              <button
                type="submit"
                className="btn btn-success btn-block"
                onClick={_onSubmitHandler}
              >
                Entrar
              </button>
            </div>
          </form>
        </div>
      </div>
    </React.Fragment>
  );
};

export default LoginPage;
