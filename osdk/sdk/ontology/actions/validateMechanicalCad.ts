import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateMechanicalCad {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assemblyName: {
      displayName: 'AssemblyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    comRadialMm: {
      displayName: 'ComRadialMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kinematicsParityPassed: {
      displayName: 'KinematicsParityPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pcbParityPassed: {
      displayName: 'PcbParityPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresOwner: {
      displayName: 'RequiresOwner';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stepValid: {
      displayName: 'StepValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    stlValid: {
      displayName: 'StlValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    tipMarginMm: {
      displayName: 'TipMarginMm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    totalMassG: {
      displayName: 'TotalMassG';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validatedAt: {
      displayName: 'ValidatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run the fail-closed mechanical CAD gate (kotoba.giemon.cad): pinch hazard, physical shutter occlusion/FOV, AABB collision, watertight STEP/STL, mass/CoM tip-over, PCB+kinematics cross-parity. Fabrication/certification stay requiresOwner.
   */
  export interface Params {
    readonly assemblyName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly comRadialMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kinematicsParityPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pcbParityPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresOwner?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stepValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly stlValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly tipMarginMm?: ActionParam.PrimitiveType<'double'> | null;

    readonly totalMassG?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the fail-closed mechanical CAD gate (kotoba.giemon.cad): pinch hazard, physical shutter occlusion/FOV, AABB collision, watertight STEP/STL, mass/CoM tip-over, PCB+kinematics cross-parity. Fabrication/certification stay requiresOwner.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateMechanicalCad.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateMechanicalCad.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the fail-closed mechanical CAD gate (kotoba.giemon.cad): pinch hazard, physical shutter occlusion/FOV, AABB collision, watertight STEP/STL, mass/CoM tip-over, PCB+kinematics cross-parity. Fabrication/certification stay requiresOwner.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assemblyName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [comRadialMm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [kinematicsParityPassed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} [pcbParityPassed]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresOwner]
 * @param {ActionParam.PrimitiveType<"boolean">} [stepValid]
 * @param {ActionParam.PrimitiveType<"boolean">} [stlValid]
 * @param {ActionParam.PrimitiveType<"double">} [tipMarginMm]
 * @param {ActionParam.PrimitiveType<"double">} [totalMassG]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [validatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateMechanicalCad extends ActionDefinition<validateMechanicalCad.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateMechanicalCad';
    description: 'Run the fail-closed mechanical CAD gate (kotoba.giemon.cad): pinch hazard, physical shutter occlusion/FOV, AABB collision, watertight STEP/STL, mass/CoM tip-over, PCB+kinematics cross-parity. Fabrication/certification stay requiresOwner.';
    displayName: 'Validate Mechanical CAD';
    modifiedEntities: {
      CadValidationReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: validateMechanicalCad.ParamsDefinition;
    rid: 'ri.action.validate-mechanical-cad';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-mechanical-cad';

    signatures: validateMechanicalCad.Signatures;
  };
  apiName: 'validateMechanicalCad';
  type: 'action';
  unsanitizedApiName: 'validate-mechanical-cad';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateMechanicalCad: validateMechanicalCad = {
  apiName: 'validateMechanicalCad',
  type: 'action',
  unsanitizedApiName: 'validate-mechanical-cad',
  osdkMetadata: $osdkMetadata,
};
