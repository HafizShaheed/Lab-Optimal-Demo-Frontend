import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Modal } from "react-bootstrap";
import useFetch from "../../APIs/Get";
import ErrorPopup from "../../Components/Popups/ErrorPopup";
import plusiconBio from "../../assets/images/plusiconBio.svg";
import minusBio from "../../assets/images/minusBio.svg";
import Pagination from "../../Components/Pagination"

const TestPanel = ({
  addProduct,
  setAddProduct,
  testPanel,
  setError,
  setStatus,
}) => {
  const [showBiomarker, setShowBiomarker] = useState(false);
  const [count, setCount] = useState(0);
  const [count1, setCount1] = useState(0);
  const [show, setShow] = useState(false);
  const [selectedPanelIndex, setSelectedPanelIndex] = useState(0);
  const [modalBiomarkers, setModalBiomarkers] = useState([]);
  const [store, setStore] = useState([]);
  const [text, setText] = useState("");
  const [success, setSuccess] = useState(false);
  const [confirmation, setConfirmation] = useState(false);

  const [testPanels, setTestPanels] = useState([
    { id: 0, name: "", description: "", biomarkers: [] },
    // { id: 0, name: "", description: "", biomarkers: ["b1", "b2"] },
  ]);

  const [selectedBiomarkers, setSelectedBiomarkers] = useState([]);
  const [panelName, setPanelName] = useState("");
  const [panelDescription, setPanelDescription] = useState("");

  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  // const [displaySearchedBiomarkers, setDisplaySearchedBiomarkers] = useState(
  //   []
  // );
  const [searchQuery, setSearchQuery] = useState("");

  const searchedBiomarkers = modalBiomarkers.filter((biomarker) =>
    biomarker.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const displaySearchedBiomarkers = searchedBiomarkers.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // useEffect(() => {
  //   const startIndex = (currentPage - 1) * parseInt(itemsPerPage);
  //   const endIndex = startIndex + parseInt(itemsPerPage);
  //   setDisplaySearchedBiomarkers(
  //     searchedBiomarkers.slice(startIndex, endIndex)
  //   );
  // }, [searchedBiomarkers, currentPage, itemsPerPage]);

  const location = useLocation();

  const { data } = useFetch(`${process.env.REACT_APP_BASE_URL}/biomarker/get`);

  const handleClose = () => {
    // setShow(false);
    setSearchQuery("");
    setShowBiomarker(false);
  };
  const handleShow = (index) => {
    const totalPanels = testPanels.length;
    setSelectedPanelIndex(index < totalPanels ? index : totalPanels - 1);

    setSelectedBiomarkers(testPanels[index].biomarkers);
    setShowBiomarker(true);
  };

  const validateTestPanels = (testPanels) => {
    if (!Array.isArray(testPanels)) {
      return false;
    }

    for (const panel of testPanels) {
      if (
        !panel?.name ||
        !panel?.description ||
        panel?.biomarkers?.length === 0
      ) {
        return false;
      }
    }

    return true;
  };

  const handlePanelNameChange = (value, index) => {
    if (value?.length > 15) {
      return;
    }
    let updatedTestPanels = [...testPanels];
    updatedTestPanels[index].name = value;
    setTestPanels(updatedTestPanels);
  };

  const handlePanelDescriptionChange = (value, index) => {
    if (value?.length > 300) {
      return;
    }

    let updatedTestPanels = [...testPanels];
    updatedTestPanels[index].description = value;
    setTestPanels(updatedTestPanels);
  };

  // const handleBiomarkerClick = (biomarker) => {
  //   let updatedTestPanels = [...testPanels];
  //   updatedTestPanels[selectedPanelIndex].biomarkers = [
  //     ...updatedTestPanels[selectedPanelIndex].biomarkers,
  //     biomarker,
  //   ];
  //   setTestPanels(updatedTestPanels);

  //   // Remove the selected biomarker from modalBiomarkers
  //   setModalBiomarkers((prev) =>
  //     prev.filter((item) => item?.name !== biomarker)
  //   );
  // };

  const handleBiomarkerClick = (biomarker) => {
    let updatedTestPanels = [...testPanels];
    updatedTestPanels[selectedPanelIndex].biomarkers = selectedBiomarkers;
    setTestPanels(updatedTestPanels);

    setSearchQuery("");
    setSelectedBiomarkers([]);
    handleClose();
  };

  const handleBiomarkerAdd = (biomarker) => {
    let currentBiomarkers = [...selectedBiomarkers];
    if (currentBiomarkers.includes(biomarker)) {
      // currentBiomarkers.filter(bio => bio === biomarker)
      currentBiomarkers = currentBiomarkers.filter((bio) => bio !== biomarker);
    } else {
      currentBiomarkers.push(biomarker);
    }
    setSelectedBiomarkers(currentBiomarkers);
  };

  const handleRemoveBiomarker = (biomarkerToRemove, panelIndex) => {
    setTestPanels((prevTestPanels) => {
      const updatedTestPanels = [...prevTestPanels];
      updatedTestPanels[panelIndex].biomarkers = updatedTestPanels[
        panelIndex
      ].biomarkers.filter((biomarker) => biomarker !== biomarkerToRemove);

      return updatedTestPanels;
    });

    setModalBiomarkers((prevModalBiomarkers) => [
      ...prevModalBiomarkers,
      { name: biomarkerToRemove },
    ]);
  };

  const handleAddTestPanel = () => {
    if (validateTestPanels(testPanels)) {
      const newTestPanel = {
        name: panelName,
        description: panelDescription,
        biomarkers: [],
      };
      if (testPanels[testPanels.length - 1].id > 1000) {
        newTestPanel.id = testPanels[testPanels.length - 1].id + 1; // Set id to 10000, 10001, ...
      } else {
        newTestPanel.id = 10000 + testPanels.length; // Set id to 10000, 10001, ...
      }

      setTestPanels([...testPanels, newTestPanel]);

      setPanelName("");
      setPanelDescription("");
      setSelectedBiomarkers([]);
      setShow(false);
    }
  };

  const deleteTestPanel = (id) => {
    setTestPanels((prev) => prev.filter((panel) => panel.id !== id));
    //  testPanels.filter((panel) => panel.id !== id);
  };

  const handleSave = () => {
    if (validateTestPanels(testPanels)) {
      const updatedTestPanels = testPanels.map((panel) => {
        const biomarkerIds = panel.biomarkers.map((biomarkerName) => {
          const selectedBiomarker = store.find(
            (item) => item.name === biomarkerName
          );
          return selectedBiomarker ? selectedBiomarker.id : null;
        });

        return {
          ...panel,
          biomarkers: biomarkerIds,
          id: panel.id > 9999 ? 0 : panel.id,
        };
      });
      setAddProduct({ ...addProduct, testPanel: updatedTestPanels });
      if (!confirmation) {
        setText(
          "Panels Saved Successfully! Testpanel(s) can not be deleted once added. Please verify the details."
        );
        setConfirmation(true);
      } else {
        setText("Panels Saved Successfully");
      }
      setSuccess(true);
    } else {
      setText("Please add the name, description and biomarker(s) for all the test panel(s).");
      setSuccess(true);
    }
  };

  const handleSaveChanges = () => {
    const updatedTestPanels = testPanels.map((panel) => {
      const biomarkerIds = panel.biomarkers.map((biomarkerName) => {
        const selectedBiomarker = store.find(
          (item) => item.name === biomarkerName
        );
        return selectedBiomarker ? selectedBiomarker.id : null;
      });

      return {
        ...panel,
        biomarkers: biomarkerIds,
        id: panel.id > 9999 ? 0 : panel.id,
      };
    });

    setAddProduct({ ...addProduct, testPanel: updatedTestPanels });

    setCount1(123);
  };

  const confirmationPopup = () => {
    setText(
      "Testpanel(s) can not be deleted once added. Please verify the details."
    );
    setSuccess(true);
    setConfirmation(true);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  useEffect(() => {
    if (data) {
      setModalBiomarkers(data?.data);
      setStore(data?.data);
    }
  }, [data]);

  useEffect(() => {
    if (location.pathname === "/editProducts") {
      if (
        validateTestPanels(testPanel) &&
        count === 0 &&
        modalBiomarkers.length > 0
      ) {
        // Create a Set of all biomarker names in testPanel
        const testPanelBiomarkersSet = new Set(
          testPanel.flatMap((panel) =>
            panel.biomarkers.map((biomarker) => biomarker.name)
          )
        );

        // Store the original modalBiomarkers in a variable
        const originalModalBiomarkers = [...modalBiomarkers];

        // Filter biomarkers from originalModalBiomarkers
        const filteredBiomarkers = originalModalBiomarkers.filter(
          (item) => !testPanelBiomarkersSet.has(item.name)
        );

        const transformedTestPanel = testPanel.map((panel) => ({
          id: panel.id,
          name: panel.name,
          description: panel.description,
          biomarkers: panel.biomarkers.map((biomarker) => biomarker.name),
        }));


        setCount((prevCount) => prevCount + 5);

        setTestPanels(transformedTestPanel);

        // Update modalBiomarkers using the filteredBiomarkers variable
        // setModalBiomarkers(filteredBiomarkers);
      }
    }
  }, [testPanel, modalBiomarkers, count, location.pathname]);

  useEffect(() => {
    if (count1 != 123 && validateTestPanels(testPanels)) {
      handleSaveChanges();
    }
  }, [testPanels]);

  return (
    <>
      {!showBiomarker ? (
        <div>
          <div className="row">
            <div className="col-lg-10">
              {testPanels.map((panel, index) => (
                <div key={index} action="" className="productadminform">
                  <div className="form-group">
                    <div className="d-flex align-items-center gap-2">
                      <label>Test Panel</label>
                      <p
                        className="m-0"
                        style={{
                          fontSize: "12px",
                          fontWeight: "700",
                          color: "#797f82",
                        }}
                      >
                        (Maximum Limit: 15 Characters)
                      </p>
                      {(panel.id === 0 || panel.id > 1000) &&
                        testPanels.length > 1 && (
                          <button onClick={() => deleteTestPanel(panel?.id)}>
                            <i className="fa-solid fa-xmark close-mod"></i>
                          </button>
                        )}
                    </div>
                    <input
                      type="text"
                      value={panel.name}
                      onChange={(e) =>
                        handlePanelNameChange(e.target.value, index)
                      }
                      className="form-control"
                      placeholder="Name"
                    />
                  </div>
                  <div className="form-group">
                    <div className="d-flex align-items-center gap-2">
                      <label>Test Panel Description</label>
                      <p
                        className="m-0"
                        style={{
                          fontSize: "12px",
                          fontWeight: "700",
                          color: "#797f82",
                        }}
                      >
                        (Maximum Limit: 300 Characters)
                      </p>
                    </div>
                    <textarea
                      value={panel.description}
                      onChange={(e) =>
                        handlePanelDescriptionChange(e.target.value, index)
                      }
                      name=""
                      placeholder="Description"
                    ></textarea>
                  </div>
                  <div className="form-group d-flex justify-content-between align-items-center">
                    <label className="m-0">Biomarkers</label>
                    <div className="">
                      <Link
                        to=""
                        className="biomarkeraddbtn blue text-white"
                        onClick={() => handleShow(index)}
                      // onClick={() => setShowBiomarker(true)}
                      >
                        {panel.biomarkers.length < 1 ? "Add" : "Edit"}
                      </Link>
                    </div>
                  </div>
                  <div className="bioaddremove">
                    {panel.biomarkers.map((biomarker, biomarkerIndex) => (
                      <div key={biomarkerIndex} className="">
                        <label
                          className="btn btn-outline-primary"
                        // onClick={() =>
                        //   handleRemoveBiomarker(biomarker, index)
                        // }
                        >
                          {biomarker}
                          {/* <i className="fa-solid fa-xmark "></i> */}
                        </label>
                        {/* <span
                  className="remove-biomarker"
                 
                >
                  <i className="fa-solid fa-xmark"></i>
                </span> */}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <div className="biomarkerbtn">
                {testPanels.length >= 10 || modalBiomarkers.length <= 0 ? (
                  <></>
                ) : (
                  <button
                    className="blue mb-5 long-tx"
                    onClick={handleAddTestPanel}
                  >
                    Add Another Test Panel
                  </button>
                )}
                <button className="blue mb-5" onClick={handleSave}>
                  Save
                </button>
              </div>
            </div>
            {success && (
              <ErrorPopup
                handleShow={setSuccess}
                text={text}
                setText={setText}
                status={true}
              />
            )}
          </div>

          {/* "Biomarkers" section */}
          <Modal
            className="logoutmodal bio-marker-modal"
            show={show}
            onHide={handleClose}
          >
            <Modal.Header>
              <i
                className="fa-solid fa-xmark close-mod"
                onClick={handleClose}
              ></i>
            </Modal.Header>
            <Modal.Body>
              <h1>Biomarkers</h1>
              <div className="bioselector biooadd">
                <ul>
                  {modalBiomarkers &&
                    modalBiomarkers.map((item) => (
                      <li
                        key={item?.id}
                        onClick={() => handleBiomarkerClick(item?.name)}
                      >
                        {item?.name} <i className="fa-solid fa-plus"></i>
                      </li>
                    ))}
                </ul>
              </div>
            </Modal.Body>
          </Modal>
        </div>
      ) : (
        <div>
          <div className="biomarkers-added-new">
            <h4>Biomarkers</h4>

            {selectedBiomarkers.length > 0 ? (
              <>
                <div className="bio-proadded">
                  {selectedBiomarkers.map((biomarker, index) => {
                    return <p key={biomarker}>{biomarker}</p>;
                  })}
                </div>
              </>
            ) : (
              <p key="noBiomarker">
                Please add biomarkers from the list below.
              </p>
            )}
          </div>
          <div className="mt-5 mb-3">
            <h1 className="mean-admin-title" style={{ fontWeight: "600" }}>
              Select Biomarkers
            </h1>
            <div className="categoriesFilter">
              <div className="search-product">
                <input
                  type="text"
                  placeholder="Select Biomarkers"
                  value={searchQuery}
                  onChange={handleSearchChange}
                />
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>
            </div>
          </div>

          <div className="biomarker">
            <div className="biomarker-table-head mt-3">
              <ul>
                <li>Id</li>
                <li>Biomarker</li>
                <li>Measurement_Unit</li>
                <li>Description</li>
                <li>Action</li>
              </ul>
            </div>

            <div className="biomarker-table-body">
              {/* <ul>
                <li>1</li>
                <li className="text-truncate">Item name</li>
                <li>unit</li>
                <li className="text-truncate">Lorem, ipsum dolor.</li>
                <li>
                  <button>
                    <img src={plusiconBio} alt="" className="" />
                  </button>
                </li>
              </ul> */}

              {displaySearchedBiomarkers.map((biomarker, ind) => {
                return (
                  <ul key={biomarker.id}>
                    <li>{(currentPage - 1) * itemsPerPage + ind + 1}</li>
                    <li className="text-truncate">{biomarker.name}</li>
                    <li>{biomarker.units.unit}</li>
                    <li className="text-truncate">
                      {biomarker?.description !== ""
                        ? biomarker?.description
                        : biomarker?.male_desc !== ""
                          ? biomarker?.male_desc
                          : biomarker?.female_desc}
                    </li>
                    <li>
                      <button
                        onClick={() => handleBiomarkerAdd(biomarker.name)}
                      >
                        <img
                          src={
                            selectedBiomarkers.includes(biomarker.name)
                              ? minusBio
                              : plusiconBio
                          }
                          alt=""
                          className=""
                        />
                      </button>
                    </li>
                  </ul>
                );
              })}
            </div>
          </div>

          {/* Pagination start */}
          {/* <div className="d-flex justify-content-between align-items-end">
            <div className="Pagination mt-4 ">
              <div className="nmbering d-flex gap-3">
                {Array.from({
                  length: Math.ceil(searchedBiomarkers.length / itemsPerPage),
                }).map((_, index) => (
                  <span
                    key={index}
                    className={
                      currentPage === index + 1
                        ? "active-pagination"
                        : "pginte-curser"
                    }
                    onClick={() => paginate(index + 1)}
                  >
                    {index + 1}
                  </span>
                ))}
              </div>
              <div className="linepag">
                <span></span>
              </div>
            </div>
            <div className="left-right-arrow-pag">
              <span
                className="p-3"
                onClick={() => currentPage > 1 && paginate(currentPage - 1)}
              >
                <i
                  className="fa-solid fa-angle-left"
                  style={{ cursor: "pointer" }}
                ></i>
              </span>
              <span
                onClick={() =>
                  currentPage <
                  Math.ceil(searchedBiomarkers.length / itemsPerPage) &&
                  paginate(currentPage + 1)
                }
              >
                <i
                  className="fa-solid fa-angle-right"
                  style={{ cursor: "pointer" }}
                ></i>
              </span>
            </div>
          </div> */}
          {/* Pagination end */}
          <Pagination pageCount={Math.ceil(searchedBiomarkers.length / itemsPerPage)} currentPage={currentPage} handlePageChange={paginate} />

          <div className="biomarkerbtn my-3">
            <button type="submit" onClick={handleBiomarkerClick}>
              Save
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default TestPanel;
