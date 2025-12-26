import React, { useEffect, useState } from "react";
import Aurora from "../reactBits/Aurora";
import {
  getAllAppliances,
  addAppliance,
  deleteAppliance,
  defaultAppliance,
} from "../Services/applianceServices";
import {
  addApplianceSubCategory,
  defaultApplianceSubCategory,
} from "../Services/applianceSubCatServices";

const AddAppliancesBox = () => {
  const [appliances, setAppliances] = useState([]);
  const [formData, setFormData] = useState(defaultAppliance);
  const [activeSubForm, setActiveSubForm] = useState(null);
  const [subForm, setSubForm] = useState(defaultApplianceSubCategory);
  const [activeTab, setActiveTab] = useState("appliances"); 
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file); // base64
    });


  useEffect(() => {
    fetchAppliances();
  }, []);

  const fetchAppliances = async () => {
    try {
      const data = await getAllAppliances();
      setAppliances(data);
    } catch (error) {
      console.error("Error fetching appliances:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddAppliance = async () => {
    if (!formData.applianceCategory || !formData.applianceName) {
      alert("Please fill in required fields");
      return;
    }
    
    try {
      await addAppliance(formData);
      await fetchAppliances();
      setFormData(defaultAppliance);
    } catch (error) {
      alert(error.message || "Failed to add appliance");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appliance?")) return;
    
    try {
      await deleteAppliance(id);
      await fetchAppliances();
    } catch (error) {
      console.error("Error deleting appliance:", error);
    }
  };

  // Subcategory handlers
  const handleSubInputChange = (e) => {
    const { name, value } = e.target;
    setSubForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddSubForm = (appliance) => {
    setActiveSubForm(appliance.applId);
    setSubForm({
      ...defaultApplianceSubCategory,
      applId: appliance.applId,
      applianceCategory: appliance.applianceCategory,
    });
    setActiveTab("subcategories");
  };

  const handleSaveSubcategory = async () => {
  
    
    try {
      await addApplianceSubCategory(subForm);
      alert("Subcategory added successfully!");
      setActiveSubForm(null);
      setSubForm(defaultApplianceSubCategory);
      setActiveTab("appliances");
    } catch (error) {
      alert(error.message);
    }
  };

  const cancelSubForm = () => {
    setActiveSubForm(null);
    setSubForm(defaultApplianceSubCategory);
    setActiveTab("appliances");
  };

  return (
    
    <div className="relative min-h-screen bg-gray-900">
<Aurora
  colors={["#00e5ff", "#00d9f5", "#00b8ff", "#00ffea"]}
  speed={1.2}
  className="absolute -inset-40 z-0 scale-[2] opacity-90"
/>




      <div className="relative z-10 p-6">
        {/* HEADER */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-400 bg-clip-text text-transparent mb-4">
            Appliance Manager
          </h1>
          <p className="text-cyan-200 text-lg">
            Streamline your appliance management with ease
          </p>
        </div>

        {/* TAB NAVIGATION */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="flex space-x-1 bg-black/30 backdrop-blur-lg rounded-xl p-1 border border-cyan-500/20">
            <button
              onClick={() => setActiveTab("appliances")}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "appliances"
                  ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg"
                  : "text-cyan-300 hover:text-white hover:bg-cyan-500/10"
              }`}
            >
              🏠 Appliances
            </button>
            <button
              onClick={() => setActiveTab("subcategories")}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "subcategories"
                  ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg"
                  : "text-cyan-300 hover:text-white hover:bg-cyan-500/10"
              }`}
            >
              📦 Subcategories
            </button>
          </div>
        </div>

        {/* APPLIANCES TAB */}
        {activeTab === "appliances" && (
          <div className="max-w-6xl mx-auto">
            {/* ADD APPLIANCE CARD */}
            <div className="bg-black/40 backdrop-blur-lg rounded-2xl border border-cyan-500/20 p-8 mb-8 shadow-2xl">
              <h2 className="text-2xl font-semibold text-cyan-300 mb-6 flex items-center">
                <span className="w-2 h-8 bg-cyan-500 rounded-full mr-3"></span>
                Add New Appliance
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="space-y-2">
                  <label className="block text-cyan-200 text-sm font-medium">
                    Appliance Category *
                  </label>
                  <input
                    type="text"
                    name="applianceCategory"
                    placeholder="e.g., Kitchen, Home, Office"
                    value={formData.applianceCategory}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-cyan-200/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-cyan-200 text-sm font-medium">
                    Appliance Name *
                  </label>
                  <input
                    type="text"
                    name="applianceName"
                    placeholder="e.g., Refrigerator, Washing Machine"
                    value={formData.applianceName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-cyan-200/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-cyan-200 text-sm font-medium">
                    Appliance Type
                  </label>
                  <select
                    name="applianceType"
                    value={formData.applianceType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select Type</option>
                    <option value="Smart">Smart</option>
                    <option value="Standard">Standard</option>
                    <option value="Premium">Premium</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Residential">Residential</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleAddAppliance}
                className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
              >
                <span>+</span>
                <span>Add Appliance</span>
              </button>
            </div>

            {/* APPLIANCE LIST */}
            <div className="bg-black/40 backdrop-blur-lg rounded-2xl border border-cyan-500/20 p-8 shadow-2xl">
              <h2 className="text-2xl font-semibold text-cyan-300 mb-6 flex items-center">
                <span className="w-2 h-8 bg-blue-500 rounded-full mr-3"></span>
                Your Appliances ({appliances.length})
              </h2>

              {appliances.length === 0 ? (
                <div className="text-center py-16">
                  <div className="text-8xl mb-6 opacity-50">🏠</div>
                  <p className="text-cyan-200 text-xl mb-2">No appliances yet</p>
                  <p className="text-cyan-200/70">Add your first appliance to get started</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {appliances.map((appliance) => (
                    <div
                      key={appliance.applId}
                      className="bg-gray-800/30 backdrop-blur-lg rounded-xl border border-cyan-500/20 p-6 hover:border-cyan-500/40 transition-all duration-300 hover:transform hover:scale-105"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-white font-semibold text-lg">
                          {appliance.applianceName}
                        </h3>
                        <span className="px-2 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full border border-cyan-500/30">
                          {appliance.applianceType}
                        </span>
                      </div>
                      
                      <p className="text-cyan-200 text-sm mb-2">
                        Category: {appliance.applianceCategory}
                      </p>
                      
                      <div className="flex space-x-2 mt-4">
                        <button
                          onClick={() => handleAddSubForm(appliance)}
                          className="flex-1 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 rounded-lg border border-green-500/30 hover:scale-105 transition text-sm"
                        >
                          ➕ Add Sub
                        </button>
                        <button
                          onClick={() => handleDelete(appliance.applId)}
                          className="px-3 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg border border-red-500/30 hover:scale-105 transition"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

      
        {activeTab === "subcategories" && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-black/40 backdrop-blur-lg rounded-2xl border border-cyan-500/20 p-8 shadow-2xl">
              <h2 className="text-2xl font-semibold text-cyan-300 mb-6 flex items-center">
                <span className="w-2 h-8 bg-green-500 rounded-full mr-3"></span>
                Add Subcategory
                {activeSubForm && (
                  <span className="ml-4 text-sm text-cyan-200 font-normal">
                    for {subForm.applianceCategory}
                  </span>
                )}
              </h2>

              {!activeSubForm ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4 opacity-50">📦</div>
                  <p className="text-cyan-200 text-lg mb-4">
                    Select an appliance first to add subcategories
                  </p>
                  <p className="text-cyan-200/70">
                    Go to the Appliances tab and click "Add Sub" on any appliance
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* BASIC INFO */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    <div className="space-y-2">
                      <label className="block text-cyan-200 text-sm font-medium">
                        Brand
                      </label>
                      <input
                        type="text"
                        name="applianceSubBrand"
                        placeholder="e.g., Samsung, LG, Whirlpool"
                        value={subForm.applianceSubBrand}
                        onChange={handleSubInputChange}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-cyan-200/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                      />
                    </div>
                  </div>
           
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-cyan-200 text-sm font-medium">
                        Model
                      </label>
                      <input
                        type="text"
                        name="applianceSubModel"
                        placeholder="e.g., RF28R7351SR"
                        value={subForm.applianceSubModel}
                        onChange={handleSubInputChange}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-cyan-200/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-cyan-200 text-sm font-medium">
                        Serial Number
                      </label>
                      <input
                        type="text"
                        name="applianceSubSerialNumber"
                        placeholder="e.g., S/N123456789"
                        value={subForm.applianceSubSerialNumber}
                        onChange={handleSubInputChange}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-cyan-200/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* PURCHASE & PRICE */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
  <label className="block text-cyan-200 text-sm font-medium">Purchase Date</label>
  <input
    type="date"
    name="applianceSubPurchaseDate"
    value={subForm.applianceSubPurchaseDate?.split("T")[0] || ""}
    onChange={(e) => {
      const date = e.target.value;
      const time = new Date().toTimeString().slice(0, 5); // HH:mm
      setSubForm({ ...subForm, applianceSubPurchaseDate: `${date}T${time}` });
    }}
    className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
  />
</div>


                    <div className="space-y-2">
                      <label className="block text-cyan-200 text-sm font-medium">
                        Price
                      </label>
                      <input
                        type="number"
                        name="applianceSubPrice"
                        placeholder="0.00"
                        value={subForm.applianceSubPrice}
                        onChange={handleSubInputChange}
                        className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-cyan-200/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                 {/* 📸 Upload Image */}
<div>
  <label className="block text-cyan-200 text-sm font-medium mb-2">
    Upload Appliance Photo
  </label>

  <div className="flex items-center space-x-4">
  <label
  htmlFor="applianceSubImage"
  className="cursor-pointer bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-5 py-2 rounded-lg shadow-md hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105"
>
  📁 Choose File
</label>

<input
  id="applianceSubImage"
  type="file"
  name="applianceSubImage"
  accept="image/*"
  onChange={(e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setSubForm((prev) => ({
        ...prev,
        applianceSubImage: reader.result,   // ✅ BASE64 STRING
        applianceSubImageFileName: file.name,
        applianceSubImageType: file.type,
      }));
    };

    reader.readAsDataURL(file); // ✅ converts to base64
  }}
  className="hidden"
/>



  {subForm.applianceSubImagePreview && (
    <img
      src={subForm.applianceSubImagePreview}
      alt="Preview"
      className="w-16 h-16 object-cover rounded-lg border border-cyan-500/30 shadow-md"
    />
  )}
</div>


  {subForm.applianceSubImageFileName && (
    <p className="text-cyan-300 text-sm mt-2 truncate">
      📸 {subForm.applianceSubImageFileName}
    </p>
  )}
</div>

                  </div>
                  </div>

                  {/* DESCRIPTION */}
                  <div className="space-y-2">
                    <label className="block text-cyan-200 text-sm font-medium">
                      Description
                    </label>
                    <textarea
                      name="applianceSubDescription"
                      placeholder="Add any additional details about this appliance..."
                      value={subForm.applianceSubDescription}
                      onChange={handleSubInputChange}
                      rows="4"
                      className="w-full px-4 py-3 bg-gray-800/50 border border-cyan-500/30 rounded-lg text-white placeholder-cyan-200/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300 resize-none"
                    />
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex justify-end space-x-4 pt-4">
                    <button
                      onClick={cancelSubForm}
                      className="px-6 py-3 bg-gray-600/30 text-gray-300 rounded-lg hover:bg-gray-600/50 transition-all duration-300 border border-gray-500/30"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveSubcategory}
                      className="px-8 py-3 bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2"
                    >
                      <span>💾</span>
                      <span>Save Subcategory</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddAppliancesBox;