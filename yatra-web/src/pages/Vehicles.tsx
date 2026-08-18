import React, { useState } from 'react';
import { Car, Plus, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { mockVehicles } from '../api/mock/mockData';
import { Vehicle } from '../types/vehicle';
import './Vehicles.css';

export const Vehicles: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>(mockVehicles);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newBrand, setNewBrand] = useState('');
  const [newReg, setNewReg] = useState('');
  const [newType, setNewType] = useState<'Bike' | 'Scooter' | 'Car' | 'Auto' | 'E-Rickshaw'>('Bike');
  const [newCapacity, setNewCapacity] = useState(1);

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Vehicle = {
      id: Date.now(),
      userId: 1,
      vehicleType: newType,
      registrationNumber: newReg,
      brandModel: newBrand,
      capacity: newCapacity,
      fuelType: 'Petrol',
      isRcVerified: false
    };
    setVehicles([...vehicles, created]);
    setShowAddModal(false);
    setNewBrand('');
    setNewReg('');
  };

  return (
    <div className="vehicles-page animate-fade-in">
      <div className="vehicles-page__header">
        <div>
          <h2 className="vehicles-page__title">My Registered Vehicles</h2>
          <p className="vehicles-page__subtitle">Manage your verified vehicles for offering rides.</p>
        </div>
        <Button variant="primary" size="sm" icon={<Plus size={16} />} onClick={() => setShowAddModal(true)}>
          Add Vehicle
        </Button>
      </div>

      <div className="vehicles-page__list">
        {vehicles.map(v => (
          <Card key={v.id} className="vehicle-card">
            <div className="vehicle-card__header">
              <div className="vehicle-card__type-badge">
                <Car size={20} color="#0d9488" />
                <span>{v.vehicleType}</span>
              </div>
              <Badge type={v.isRcVerified ? 'verified' : 'neutral'}>
                {v.isRcVerified ? '✓ RC Verified' : 'Pending Verification'}
              </Badge>
            </div>

            <div className="vehicle-card__body">
              <h3 className="vehicle-card__model">{v.brandModel}</h3>
              <span className="vehicle-card__reg">{v.registrationNumber}</span>
              
              <div className="vehicle-card__meta">
                <span>Capacity: <strong>{v.capacity} seat{v.capacity > 1 ? 's' : ''}</strong></span>
                {v.fuelType && <span>Fuel: <strong>{v.fuelType}</strong></span>}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {showAddModal && (
        <div className="vehicles-modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="vehicles-modal" onClick={e => e.stopPropagation()}>
            <h3 className="vehicles-modal__title">Add New Vehicle</h3>
            <form onSubmit={handleAddVehicle} className="vehicles-modal__form">
              <div className="vehicles-modal__field">
                <label>Vehicle Category</label>
                <select value={newType} onChange={e => setNewType(e.target.value as any)}>
                  <option value="Bike">Bike</option>
                  <option value="Scooter">Scooter</option>
                  <option value="Car">Car</option>
                  <option value="Auto">Auto</option>
                  <option value="E-Rickshaw">E-Rickshaw</option>
                </select>
              </div>

              <div className="vehicles-modal__field">
                <label>Brand & Model</label>
                <input
                  type="text"
                  placeholder="e.g. Royal Enfield Classic 350"
                  value={newBrand}
                  onChange={e => setNewBrand(e.target.value)}
                  required
                />
              </div>

              <div className="vehicles-modal__field">
                <label>Registration Number</label>
                <input
                  type="text"
                  placeholder="e.g. UK 07 XY 8899"
                  value={newReg}
                  onChange={e => setNewReg(e.target.value)}
                  required
                />
              </div>

              <div className="vehicles-modal__field">
                <label>Seat Capacity for Passengers</label>
                <input
                  type="number"
                  min="1"
                  max="6"
                  value={newCapacity}
                  onChange={e => setNewCapacity(parseInt(e.target.value) || 1)}
                  required
                />
              </div>

              <div className="vehicles-modal__actions">
                <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
                <Button type="submit" variant="primary">Register & Verify</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
