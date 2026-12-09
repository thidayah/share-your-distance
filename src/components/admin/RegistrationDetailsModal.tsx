'use client'

import { Registration } from "@/lib/supabase/service/registrations/types";
import { Icon } from '@iconify/react'

interface RegistrationDetailsModalProps {
  registration: Registration;
  onClose: () => void;
}

export default function RegistrationDetailsModal({ registration, onClose }: RegistrationDetailsModalProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString?: string | null) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      // hour: '2-digit',
      // minute: '2-digit'
    })
  }

  const calculateAge = (dateOfBirth: string) => {
    const birthDate = new Date(dateOfBirth)
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }

    return age
  }

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'expired': return 'bg-orange-100 text-orange-800'
      case 'failed': return 'bg-red-100 text-red-800'
      case 'refunded': return 'bg-blue-100 text-blue-800'
      case 'cancelled': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div onClick={onClose} className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-start justify-center p-4 z-50 overflow-y-auto">
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-lg max-w-4xl w-full my-8">
        {/* Header */}
        <div className="p-6 border-b border-zinc-200 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-zinc-900">
              Registration Details
            </h2>
            <p className="text-sm text-zinc-600">
              {registration.registration_number}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-zinc-700"
          >
            <Icon icon="mdi:close" className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(100vh-250px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Personal Information */}
            <div className="space-y-6">
              {/* Participant Info */}
              <div>
                <h3 className="text-lg font-medium text-zinc-900 mb-4 flex items-center">
                  <Icon icon="mdi:account-details" className="h-5 w-5 mr-2" />
                  Participant Information
                </h3>
                <div className="bg-zinc-50 rounded-lg p-4 space-y-3">
                  <div className="flex items-center">
                    <div>
                      <div className="text-lg font-semibold text-zinc-900">{registration.full_name} <span className="text-sm font-medium text-zinc-500 capitalize">({calculateAge(registration.date_of_birth)} years)</span></div>
                      {/* <div className="text-sm text-zinc-500 capitalize">{registration.gender}, {calculateAge(registration.date_of_birth)} years</div> */}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Date of Birth</div>
                      <div className="text-sm text-zinc-500 font-medium">{formatDate(registration.date_of_birth)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Gender</div>
                      <div className="text-sm text-zinc-500 font-medium capitalize">{registration.gender}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Nationality</div>
                      <div className="text-sm text-zinc-500 font-medium">{registration.nationality}</div>
                    </div>
                    {registration.id_number && (
                      <div>
                        <div className="text-xs text-zinc-900 font-semibold">ID Number (KTP)</div>
                        <div className="text-sm text-zinc-500 font-medium">{registration.id_number}</div>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Email</div>
                      <div className="text-sm text-zinc-500 font-medium break-all">{registration.email}</div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Phone</div>
                      <div className="text-sm text-zinc-500 font-medium">{registration.phone}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div>
                <h3 className="text-lg font-medium text-zinc-900 mb-4 flex items-center">
                  <Icon icon="mdi:account-link" className="h-5 w-5 mr-2" />
                  Social Profiles
                </h3>
                <div className="bg-zinc-50 rounded-lg p-4 space-y-3">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Strava</div>
                      {registration.strava_url ? (
                        <a className="break-all text-sm text-blue-700 underline" href={registration.strava_url} target="_blank" rel="noreferrer">
                          {registration.strava_url}
                        </a>
                      ) : (
                        <div className="text-sm text-zinc-500">Not provided</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Medical Information */}
              {registration.medical_conditions && (
                <div>
                  <h3 className="text-lg font-medium text-zinc-900 mb-4 flex items-center">
                    <Icon icon="mdi:medical-bag" className="h-5 w-5 mr-2" />
                    Medical Information
                  </h3>
                  <div className="bg-red-50 border border-red-100 rounded-lg p-4">
                    <div className="text-sm font-medium text-red-800">{registration.medical_conditions}</div>
                  </div>
                </div>
              )}

              {/* Emergency Contact */}
              <div>
                <h3 className="text-lg font-medium text-zinc-900 mb-4 flex items-center">
                  <Icon icon="mdi:phone-alert" className="h-5 w-5 mr-2" />
                  Emergency Contact
                </h3>
                <div className="bg-zinc-50 rounded-lg p-4 space-y-3">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm font-semibold text-zinc-900">Name</div>
                      <div className="text-xs text-zinc-500 font-medium">{registration.emergency_contact_name} ({registration.emergency_contact_relationship})</div>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-900">Phone Number</div>
                      <div className="text-sm text-zinc-500 font-medium">{registration.emergency_contact_phone}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Registration & Payment */}
            <div className="space-y-6">
              {/* Registration Details */}
              <div>
                <h3 className="text-lg font-medium text-zinc-900 mb-4 flex items-center">
                  <Icon icon="mdi:clipboard-text" className="h-5 w-5 mr-2" />
                  Registration Details
                </h3>
                <div className="bg-zinc-50 rounded-lg p-4 space-y-3">
                  <div>
                    <div className="text-xs text-zinc-900 font-semibold">Category</div>
                    <div className="text-sm text-zinc-500 font-medium">
                      {registration.category?.name || 'N/A'} • {registration.category?.distance || 'N/A'}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Registration Date</div>
                      <div className="text-sm text-zinc-500 font-medium">{formatDate(registration.created_at)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Last Updated</div>
                      <div className="text-sm text-zinc-500 font-medium">{formatDate(registration.updated_at)}</div>
                    </div>
                  </div>

                  {registration.ip_address && (
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">IP Address</div>
                      <div className="text-sm text-zinc-500 font-medium font-mono">{registration.ip_address}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Information */}
              <div>
                <h3 className="text-lg font-medium text-zinc-900 mb-4 flex items-center">
                  <Icon icon="mdi:cash" className="h-5 w-5 mr-2" />
                  Payment Information
                </h3>
                <div className="bg-zinc-50 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Amount</div>
                      <div className="text-lg font-bold text-zinc-900">{formatCurrency(registration.total_amount)}</div>
                    </div>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getPaymentStatusColor(registration.payment_status)}`}>
                      {registration.payment_status.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Payment Method</div>
                      <div className="text-sm text-zinc-500 font-medium">{registration.payment_method || 'N/A'}</div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Payment Date</div>
                      <div className="text-sm text-zinc-500 font-medium">{formatDate(registration.payment_date)}</div>
                    </div>
                  </div>

                  {registration.external_order_id && (
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Midtrans Order ID</div>
                      <div className="text-sm text-zinc-500 font-medium font-mono">{registration.external_order_id}</div>
                    </div>
                  )}
                  {registration.external_transaction_id && (
                    <div>
                      <div className="text-xs text-zinc-900 font-semibold">Midtrans Transaction ID</div>
                      <div className="text-sm text-zinc-500 font-medium font-mono">{registration.external_transaction_id}</div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>

          <div className="mt-8 border-t border-zinc-200 pt-6">
            <h3 className="text-lg font-medium text-zinc-900">Consent</h3>
            <p className="mt-2 text-sm text-zinc-500">
              {registration.consent_given_at
                ? `Terms and privacy policy accepted on ${formatDate(registration.consent_given_at)}`
                : 'No consent timestamp recorded'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-zinc-200 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-zinc-700 bg-zinc-100 rounded-md hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-zinc-900 text-white rounded-md hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 cursor-pointer"
          >
            Print Details
          </button>
        </div>
      </div>
    </div>
  )
}