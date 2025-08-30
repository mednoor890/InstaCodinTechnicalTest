"use client";
import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import ProductsTable from "./ProductsTable";
import VariantsTable from "./VariantsTable";

export const ManagementPage = () => {
  const { user, logout } = useAuth();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
  };

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">
              E-commerce Catalog Management
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">
                Welcome, {user?.username}
              </span>
              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="space-y-8">
            {/* Products Table */}
            <div className="bg-white shadow rounded-lg">
              <ProductsTable
                onProductSelect={handleProductSelect}
                selectedProduct={selectedProduct}
                refreshKey={refreshKey}
                onRefresh={handleRefresh}
              />
            </div>

            {/* Variants Table */}
            <div className="bg-white shadow rounded-lg">
              <VariantsTable
                selectedProduct={selectedProduct}
                refreshKey={refreshKey}
                onRefresh={handleRefresh}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagementPage;
